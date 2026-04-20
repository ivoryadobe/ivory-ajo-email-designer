/**
 * extract-colors.js
 * Uses sharp to extract dominant colors from a screenshot by sampling
 * key regions (header, hero, body). Supplements CSS-extracted colors
 * for image-heavy or CSS-variable-light sites.
 *
 * Usage:
 *   SCREENSHOT=output/example.com/screenshot.png node extract-colors.js
 */

const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const screenshotPath = process.env.SCREENSHOT;
if (!screenshotPath || !fs.existsSync(screenshotPath)) {
  console.error('Error: Set SCREENSHOT to a valid PNG path (e.g. SCREENSHOT=output/example.com/screenshot.png)');
  process.exit(1);
}

const outputPath = path.join(path.dirname(screenshotPath), 'brand_colors.json');

function toHex(r, g, b) {
  return '#' + [r, g, b].map(v => Math.round(v).toString(16).padStart(2, '0')).join('');
}

function isNearWhite(r, g, b) {
  return r > 240 && g > 240 && b > 240;
}

function isNearBlack(r, g, b) {
  return r < 20 && g < 20 && b < 20;
}

function isMeaningful(r, g, b) {
  return !isNearWhite(r, g, b) && !isNearBlack(r, g, b);
}

async function sampleRegion(imgPath, region) {
  const { channels } = await sharp(imgPath)
    .extract(region)
    .removeAlpha()
    .stats();
  const [R, G, B] = channels.map(c => c.mean);
  return { hex: toHex(R, G, B), r: Math.round(R), g: Math.round(G), b: Math.round(B) };
}

(async () => {
  const meta = await sharp(screenshotPath).metadata();
  const { width: w, height: h } = meta;

  // Slice the image into vertical bands
  const headerH = Math.max(80, Math.floor(h * 0.12));
  const heroH    = Math.min(Math.floor(h * 0.45), 400);
  const bodyY    = Math.floor(h * 0.55);
  const bodyH    = Math.max(80, Math.floor(h * 0.25));

  const [header, hero, body] = await Promise.all([
    sampleRegion(screenshotPath, { left: 0, top: 0,    width: w, height: headerH }),
    sampleRegion(screenshotPath, { left: 0, top: 0,    width: w, height: heroH   }),
    sampleRegion(screenshotPath, { left: 0, top: bodyY, width: w, height: bodyH  }),
  ]);

  // Pick the most visually distinct (non-white, non-black) sample as accent candidate
  const candidates = [header, hero, body].filter(c => isMeaningful(c.r, c.g, c.b));
  const accent = candidates[0] || hero;

  const colors = {
    header:  { hex: header.hex, note: 'top ~12% of page — likely nav/header background' },
    hero:    { hex: hero.hex,   note: 'top ~45% of page — hero section dominant tone' },
    body:    { hex: body.hex,   note: 'mid page — body/content area background' },
    accent:  { hex: accent.hex, note: 'most visually distinct non-white/black region' },
  };

  fs.writeFileSync(outputPath, JSON.stringify(colors, null, 2));

  console.log('\nExtracted colors:');
  for (const [region, data] of Object.entries(colors)) {
    console.log(`  ${region.padEnd(8)} ${data.hex}  (${data.note})`);
  }
  console.log(`\nSaved to ${outputPath}`);
})();
