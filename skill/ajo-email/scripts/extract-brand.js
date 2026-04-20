/**
 * extract-brand.js
 * Crawls a website and extracts brand data (colors, fonts, copy, logos, social links).
 * Saves brand_raw.json and screenshot.png to output/<domain>-YYYYMMDD-HHmmss/.
 *
 * Usage:
 *   TARGET_URL=https://example.com node extract-brand.js
 */

const { chromium } = require('playwright');
const { pathToFileURL } = require('url');
const path = require('path');
const fs = require('fs');

const TARGET_URL = process.env.TARGET_URL;
if (!TARGET_URL) {
  console.error('Error: Set TARGET_URL env var (e.g. TARGET_URL=https://example.com node extract-brand.js)');
  process.exit(1);
}

function datetimeStamp() {
  const now = new Date();
  const d = [now.getFullYear(), String(now.getMonth()+1).padStart(2,'0'), String(now.getDate()).padStart(2,'0')].join('');
  const t = [String(now.getHours()).padStart(2,'0'), String(now.getMinutes()).padStart(2,'0'), String(now.getSeconds()).padStart(2,'0')].join('');
  return `${d}-${t}`;
}

const domain = new URL(TARGET_URL).hostname.replace(/^www\./, '');
const outputDir = path.join('output', `${domain}-${datetimeStamp()}`);
fs.mkdirSync(outputDir, { recursive: true });
console.log(`Output folder: ${outputDir}`);

// Pages most likely to contain brand/identity information
const PRIORITY_PATH_KEYWORDS = [
  'about', 'brand', 'style', 'identity', 'story', 'who-we-are',
  'company', 'mission', 'values', 'products', 'services', 'work'
];
const MAX_EXTRA_PAGES = 5;

async function extractPageData(page) {
  return await page.evaluate(() => {
    // --- CSS custom properties ---
    const cssVars = {};
    for (const sheet of document.styleSheets) {
      try {
        for (const rule of sheet.cssRules) {
          if (rule.style) {
            for (let i = 0; i < rule.style.length; i++) {
              const prop = rule.style[i];
              if (prop.startsWith('--')) {
                cssVars[prop] = rule.style.getPropertyValue(prop).trim();
              }
            }
          }
        }
      } catch (_) {}
    }

    // --- Computed styles on key elements ---
    const getStyle = (selectors, props) => {
      for (const sel of selectors) {
        const el = document.querySelector(sel);
        if (el) {
          const s = getComputedStyle(el);
          return props.reduce((acc, p) => { acc[p] = s[p]; return acc; }, { _matchedSelector: sel });
        }
      }
      return null;
    };

    const headingStyle = getStyle(
      ['h1', 'h2', '.hero h1', '.hero h2'],
      ['fontFamily', 'fontSize', 'fontWeight', 'color', 'letterSpacing', 'lineHeight']
    );
    const bodyStyle = getStyle(
      ['p', 'body', 'main'],
      ['fontFamily', 'fontSize', 'color', 'lineHeight', 'backgroundColor']
    );
    const headerBg = getStyle(
      ['header', 'nav', '[class*="header"]', '[class*="nav"]'],
      ['backgroundColor', 'color']
    );
    const btnStyle = getStyle(
      ['[class*="btn-primary"]', '[class*="button--primary"]', '[class*="cta"]', 'button[type="submit"]', 'button'],
      ['backgroundColor', 'color', 'borderRadius', 'border', 'fontFamily', 'fontWeight', 'padding']
    );

    // --- Logo ---
    const logoSelectors = [
      'header img[src*="logo"]', '[class*="logo"] img', '[id*="logo"] img',
      'nav img', 'header img', 'a[href="/"] img'
    ];
    let logoUrl = null;
    for (const sel of logoSelectors) {
      const el = document.querySelector(sel);
      if (el && el.src) { logoUrl = el.src; break; }
    }

    // --- Hero / key copy ---
    const heroH1 = document.querySelector('h1')?.innerText?.trim() || null;
    const heroH2 = document.querySelector('h2')?.innerText?.trim() || null;
    const heroSubtitle = document.querySelector('[class*="subtitle"], [class*="sub-headline"], [class*="tagline"]')?.innerText?.trim() || null;
    const heroCTA = document.querySelector(
      '[class*="cta"], [class*="hero"] a, [class*="btn-primary"], [class*="button--primary"]'
    )?.innerText?.trim() || null;

    // --- Social links ---
    const socialLinks = {};
    const socialPlatforms = ['facebook', 'instagram', 'twitter', 'x.com', 'linkedin', 'youtube', 'tiktok', 'pinterest', 'snapchat'];
    document.querySelectorAll('a[href]').forEach(a => {
      socialPlatforms.forEach(platform => {
        const key = platform === 'x.com' ? 'twitter' : platform;
        if (!socialLinks[key] && a.href.includes(platform)) {
          socialLinks[key] = a.href;
        }
      });
    });

    // --- Internal links for crawling ---
    const internalLinks = Array.from(document.querySelectorAll('a[href]'))
      .map(a => { try { return new URL(a.href); } catch (_) { return null; } })
      .filter(u => u && u.hostname === location.hostname && !u.pathname.match(/\.(pdf|jpg|png|svg|zip|xml)$/i))
      .map(u => u.pathname)
      .filter((v, i, a) => a.indexOf(v) === i && v !== location.pathname);

    return {
      url: location.href,
      title: document.title,
      cssVars,
      headingStyle,
      bodyStyle,
      headerBg,
      btnStyle,
      logoUrl,
      heroH1,
      heroH2,
      heroSubtitle,
      heroCTA,
      socialLinks,
      internalLinks,
    };
  });
}

(async () => {
  let browser;
  try {
  browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1280, height: 800 });

  console.log(`\nCrawling homepage: ${TARGET_URL}`);
  await page.goto(TARGET_URL, { waitUntil: 'networkidle', timeout: 30000 });

  // Above-fold screenshot for visual brand reference
  const screenshotPath = path.join(outputDir, 'screenshot.png');
  await page.screenshot({ path: screenshotPath, fullPage: false });
  console.log(`Screenshot saved: ${screenshotPath}`);

  const homeData = await extractPageData(page);
  const allData = [homeData];

  // Prioritize brand-relevant pages, then fill with others
  const allLinks = homeData.internalLinks;
  const prioritized = allLinks.filter(p =>
    PRIORITY_PATH_KEYWORDS.some(kw => p.toLowerCase().includes(kw))
  );
  const others = allLinks.filter(p =>
    !prioritized.includes(p) && p !== '/' && !p.includes('#') && p.split('/').length <= 3
  );
  const pagesToVisit = [...new Set([...prioritized, ...others])].slice(0, MAX_EXTRA_PAGES);

  const base = new URL(TARGET_URL).origin;
  for (const linkPath of pagesToVisit) {
    try {
      const url = base + linkPath;
      console.log(`Crawling: ${url}`);
      await page.goto(url, { waitUntil: 'networkidle', timeout: 15000 });
      allData.push(await extractPageData(page));
    } catch (e) {
      console.warn(`  Skipped ${linkPath}: ${e.message.split('\n')[0]}`);
    }
  }

  await browser.close();

  const rawPath = path.join(outputDir, 'brand_raw.json');
  fs.writeFileSync(rawPath, JSON.stringify({ domain, targetUrl: TARGET_URL, crawledPages: allData }, null, 2));

  console.log(`\nDone. ${allData.length} page(s) crawled.`);
  console.log(`Raw data:   ${rawPath}`);
  console.log(`Screenshot: ${screenshotPath}`);
  } catch (err) {
    if (browser) await browser.close().catch(() => {});
    console.error(`\nCrawl failed: ${err.message.split('\n')[0]}`);
    console.error(`Output folder was created at: ${outputDir}`);
    console.error(`Use this folder path for the manual fallback (§12.2a).`);
    process.exit(1);
  }
})();
