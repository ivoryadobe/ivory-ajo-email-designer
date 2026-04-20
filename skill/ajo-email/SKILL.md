---
name: ajo-email
description: Generate or edit HTML emails fully compatible with the Adobe Journey Optimizer (AJO) WYSIWYG email designer. Use this skill whenever the user asks to create, build, edit, or convert an email intended for AJO / Journey Optimizer / the AJO email designer — including requests mentioning "AJO template", "Journey Optimizer template", "editable AJO email", "WYSIWYG email", or cleaning up existing HTML so it is re-editable inside AJO. The skill enforces the non-standard dialect (`acr-*` classes, `colspan*` columns, `data-structure-id`/`data-component-id` attributes, required head blocks, MSO wrappers, single-level structures) that the AJO editor relies on to parse a document into structures and components.
---

# AJO Email Designer — HTML Generation & Editing Guide

AJO's WYSIWYG editor parses a strict, non-standard HTML dialect. Generic email HTML will render but will **not** be re-editable — the editor identifies structures and components by specific `acr-*` classes, `data-*` attributes, and exact CSS class names. Miss any of them and the designer will either drop the content into a read-only "HTML" block or reject the import entirely.

This skill is the authoritative reference for generating new AJO emails and for retrofitting existing HTML into AJO-compatible form.

---

## 1. Core Rules (Do Not Violate)

1. **One level of structures only.** An `acr-structure` contains columns (`<th class="colspanX">`) which contain components. **Never nest an `acr-structure` inside another `acr-structure`, and never nest an `acr-component` inside another `acr-component`.** Use the `grid` or `container` component if you need a secondary layout within a column.
2. **All structures live inside the outer `<div class="acr-container">`.** That container is the direct child of `<body>`.
3. **Every structure, component, and column uses the exact prefabricated class names** listed in this guide. Do not invent new ones — the editor pattern-matches on them.
4. **Copy the head `<style>` blocks verbatim.** All 5 blocks (4 `<style data-name="…">` + 1 MSO conditional) are mandatory. The editor keys on `data-name` attributes.
5. **Preserve the exact `<html class style>` / `<body class id="acr-body">` signature.** Do not add `lang`, remove the empty `class`, or rename the body id.
6. **Empty drop zones need the `is-empty` class.** Empty `<th>` columns and empty components (`html`, `offer-decision`, `container-wrapper`, `acr-grid-column`) all get `is-empty` so the designer renders the "Drop content here" placeholder.
7. **Outlook/MSO conditional wrappers are required** on every component whose template shows them. They are marked in the component with `data-has-int-mso-hack="true"`.

If a requirement in this file conflicts with something you would do in generic email HTML (e.g. omitting inline widths, using `<div>` grids, inlining structures), the rule here wins.

---

## 2. Document Skeleton

Every AJO email starts from this skeleton. Paste the head block from `references/head-template.md` verbatim.

```html
<!DOCTYPE html>
<html class style>
<head>
  <meta charset="utf-8">
  <meta name="content-version" content="3.3.52">
  <meta name="x-apple-disable-message-reformatting">
  <meta name="viewport" content="width=device-width,initial-scale=1.0">
  <!-- PASTE ALL 5 BLOCKS FROM references/head-template.md HERE -->
</head>
<body class id="acr-body">
  <!-- optional: <span class="preheader">Preview text for inbox.</span> -->
  <div class="acr-container">
    <!-- structures go here, one after another -->
  </div>
</body>
</html>
```

Required signature details:
- `<html class style>` — both attributes present and **empty** (no `="..."`). Do not add `lang`.
- `<body class id="acr-body">` — `class` empty, `id` literally `acr-body`.
- `<meta name="content-version" content="3.3.52">` — keep this meta; the editor reads it.
- `<div class="acr-container">` — sole wrapper for all structures. No siblings.
- `<span class="preheader">` — first child of body when preview text is needed. It is hidden by the default style block.

---

## 3. Structures (Row Layouts)

A structure is a fixed-width 750px table representing one row of the email. It contains 1 to N `<th>` column cells. Every structure follows this shape:

```html
<div class="acr-structure"
     data-structure-id="[ID]"
     data-structure-name="richtext.structure_[NAME]"
     data-lock-type="editable">
  <table class="structure__table" align="center" cellpadding="0" cellspacing="0" border="0" width="750">
    <tbody>
      <tr role="presentation">
        <!-- <th class="colspan…"> cells here -->
      </tr>
    </tbody>
  </table>
</div>
```

**`data-structure-name` is always `richtext.structure_` + the id with hyphens replaced by underscores.** E.g. `1-2-column-left` → `richtext.structure_1_2_column_left`.

### 3.1 Complete Structure Catalog

| UI label (designer) | `data-structure-id` | Columns (left → right)              | Widths           |
|---------------------|---------------------|-------------------------------------|------------------|
| 1:1 column          | `1-1-column`        | `colspan1`                          | 100%             |
| 1:2 column Left     | `1-2-column-left`   | `colspan33` + `colspan66`           | 33% / 66%        |
| 1:3 column Left     | `1-3-column-left`   | `colspan4` + `colspan3`             | 25% / 75%        |
| 2:1 column Right    | `2-1-column-right`  | `colspan66` + `colspan33`           | 66% / 33%        |
| 2:2 column          | `2-2-column`        | `colspan2` + `colspan2`             | 50% / 50%        |
| 3:1 column Right    | `3-1-column-right`  | `colspan3` + `colspan4`             | 75% / 25%        |
| 3:3 column          | `3-3-column`        | 3 × `colspan-n` with `width:33.33%` | 33.33% each      |
| 4:4 column          | `4-4-column`        | 4 × `colspan4`                      | 25% each         |
| n:n column          | `n-n-column`        | N × `colspan-n` with inline `style="width:X%;"` | free, must sum 100% |

### 3.2 The Counterintuitive Colspan Map

The `colspan*` class names do **not** follow a consistent logic. Memorize the mapping:

| Class       | Width | When to use                                                    |
|-------------|-------|----------------------------------------------------------------|
| `colspan1`  | 100%  | The one full-width column in `1-1-column`                      |
| `colspan2`  | 50%   | Either column of `2-2-column`                                  |
| `colspan3`  | **75%** | The 75% column in `1-3-column-left` (right) or `3-1-column-right` (left) |
| `colspan4`  | **25%** | Every 25% column (`1-3`, `3-1`, `4-4`)                       |
| `colspan33` | 33%   | The 33% column in `1-2-column-left` or `2-1-column-right`      |
| `colspan66` | 66%   | The 66% column in `1-2-column-left` or `2-1-column-right`      |
| `colspan-n` | custom | Free-width columns in `n-n-column` and `3-3-column`. Inline `style="width:X%;"` is required. |

**Never** make up `colspan50` or `colspan25`. Only the seven class names above are recognized.

### 3.3 Empty Column Rule

Every `<th>` that has no component yet gets the `is-empty` class so AJO renders the drop zone:

```html
<th class="colspan66 is-empty"></th>
```

Remove `is-empty` as soon as you place a component inside.

Ready-to-paste templates for all nine structures live in `references/structures.md`.

---

## 4. Components (Content Blocks)

Components live inside a `<th class="colspanX">` cell. Multiple components can stack vertically in one column by adding them one after another. Every component shares the same outer wrapper pattern:

```html
<div class="acr-fragment acr-component [optional extra class]"
     data-component-id="[TYPE]"
     [data-has-int-mso-hack="true" if MSO wrappers are present]
     data-lock-type="editable"
     data-contenteditable="false">
  <!-- component-specific content -->
</div>
```

Required on every component without exception:
- Class list begins with **both** `acr-fragment` and `acr-component`.
- `data-component-id` — identifies the component type. The editor reads this to pick the right UI panel.
- `data-lock-type="editable"` — always this literal string.
- `data-contenteditable="false"` — always false on the outer wrapper. The inner editable region (text-container, button label span, etc.) gets `data-contenteditable="true"`.

### 4.1 Complete Component Catalog

| UI label      | `data-component-id` | Extra classes                | `data-has-int-mso-hack` | Key inner structure                     |
|---------------|---------------------|------------------------------|-------------------------|-----------------------------------------|
| Container     | `container`         | —                            | —                       | `<div class="container-wrapper">` inside MSO wrapper |
| Button        | `button:2`          | —                            | `true`                  | VML `<v:roundrect>` + `<a><div class="button-container"><span>Label</span></div></a>` |
| Text          | `text`              | —                            | —                       | `<div class="text-container" data-contenteditable="true">` holding `<p>/<h1-6>/<ul>/<ol>` |
| Divider       | `divider`           | `divider-container`          | `true`                  | Double-nested MSO table + `<div class="divider-mso-hidden">` |
| Html (raw)    | `html`              | `is-empty` (when empty)      | —                       | Literally empty `<div>` when empty; user's raw HTML when populated |
| Image         | `image`             | `image-container`            | `true`                  | MSO wrapper + `<img>` (or `<div class="component-image-container">` placeholder when empty) |
| Social        | `social`            | —                            | `true`                  | MSO wrapper + `<table>` with `<tr class="component-social-container">` of icon `<td>`s |
| Offer decision| `offer-decision`    | `is-empty` (when empty)      | —                       | Empty `<div>`; `data-source-uuid` attribute is required |
| Grid          | `grid`              | `acr-grid`                   | —                       | `<table class="acr-grid-table">` with `<td class="acr-grid-column">` cells |

Ready-to-paste templates with all wrappers, MSO tags, and attributes live in `references/components.md`.

### 4.2 Component Rules to Remember

- **Button id is literally `button:2`** (with the colon). That is not a typo — earlier button variants existed and the designer only accepts v2 now.
- **Divider gets two classes on the outer div** (`acr-fragment acr-component divider-container`) and double-nested MSO tables to produce the 1px horizontal line in Outlook.
- **Image component supports dark mode** by including two `<img>` tags — one with `class="acr-light-img"` and one with `class="acr-dark-img"` + inline `display:none`. The dark-mode style block in the head swaps them automatically. Never use custom names like `logo-dark`; only `acr-light-img` / `acr-dark-img` are recognized.
- **Social icon images require `data-medialibrary-id`, `data-mediarepo-id`, and `data-medialibrary-source="aem"` attributes.** Without them the editor renders a broken image placeholder. The parent `<a>` needs `data-component-social-icon-id` with one of: `facebook`, `instagram`, `twitter`, `linkedin`, `youtube`, `pinterest`, `tiktok`, `snapchat`, `whatsapp`.
- **Offer decision requires `data-source-uuid`.** It references an AJO Offer Decisioning activity. If the user does not supply a uuid, leave a placeholder value and flag it in your response so they can replace it.
- **Grid cells get `is-empty` when empty**, just like structure columns. Each `acr-grid-column` cell must have an inline `width` percentage.
- **Container wrapper gets `is-empty` when empty.** When content is added, drop the class.
- **HTML (raw) component** is the escape hatch for anything the other components can't express. It will render but will not be re-editable inside AJO beyond swapping the raw HTML blob. Use it sparingly.

---

## 5. Head Block (Mandatory)

`references/head-template.md` contains the exact 5-block head payload. It is ~4 KB of minified CSS and must be inserted **verbatim**. Do not:
- Rename any `data-name` attribute.
- Reorder the blocks.
- Remove the MSO conditional (`<!--[if gte mso 9]><style acrite-mso-css="true">…</style><![endif]-->`).
- Minify further, expand, or lint it.

The blocks and what they do:

1. `<style data-name="default">` — base resets, `colspan*` widths, heading defaults, visibility helpers (`is-desktop-hidden`, `is-mobile-visible`, etc.), dark-image hide rule.
2. `<style data-name="grid">` — `acr-grid-table` rules and mobile stacking.
3. `<style data-name="media-default-max-width-500px">` — the 500 px mobile breakpoint. Stacks all columns, swaps mobile/desktop visibility.
4. `<style data-name="media-custom-prefers-color-scheme-dark">` — swaps `.acr-light-img` and `.acr-dark-img` when the OS is in dark mode.
5. `<!--[if gte mso 9]><style acrite-mso-css="true">` — Outlook/MSO overrides (removes borders/margins, fixes table spacing, hides preheader via `mso-hide:all`).

---

## 6. Visibility & State Classes

Add these to `<th>` columns or component outer divs as needed:

| Class                    | Effect                                          |
|--------------------------|-------------------------------------------------|
| `is-empty`               | Marks an empty drop zone (column, container, html, grid cell, offer-decision). Drop it once content is added. |
| `is-desktop-hidden`      | Hidden at ≥500 px.                              |
| `is-mobile-hidden`       | Hidden at <500 px.                              |
| `is-desktop-visible`     | Shown only on desktop (display swaps on `th` elements to `table-cell`). |
| `is-mobile-visible`      | Shown only on mobile.                           |
| `mso-is-desktop-hidden`  | Additional MSO-specific hide for Outlook.       |

---

## 7. MSO / Outlook Compatibility

Outlook (Windows) uses Microsoft Word's rendering engine and ignores most modern CSS. AJO components work around this with:

1. **Conditional comments wrapping the component body:**
   ```html
   <!--[if mso]><table cellpadding="0" cellspacing="0" border="0" width="100%"><tr><td style="text-align: center;" ><![endif]-->
     <!-- actual component HTML -->
   <!--[if mso]></td></tr></table><![endif]-->
   ```
   Any component whose template shows these wrappers must keep them. They are marked with `data-has-int-mso-hack="true"`.

2. **VML for the button** — the button is drawn with `<v:roundrect>` inside an MSO-only branch, while modern clients see the HTML `<div class="button-container">` fallback.

3. **Double-nested MSO table for the divider** — renders a 1 px colored horizontal line in Outlook.

4. **The 5th head block** (the MSO conditional `<style acrite-mso-css="true">`) neutralizes Outlook margins, borders, and `mso-table-*space`.

Never collapse MSO comments into modern HTML. Never move them outside the component wrapper.

---

## 8. Generation Workflow

When the user asks for a new AJO email:

1. Create the output folder before writing anything. Derive a short slug from the campaign name or subject (e.g. `vs-summer`, `welcome`), then append a datetime stamp: `output/<slug>-YYYYMMDD-HHmmss/`. Run `mkdir -p` on that path. All files for this run — HTML, preview PNG — go inside it.
2. Start from the skeleton in §2. Paste the full head block from `references/head-template.md`.
2. Sketch the page as a vertical sequence of rows. Each row → one `acr-structure`. Pick the closest structure id from §3.1. If no preset fits, use `n-n-column` with inline widths that sum to 100%.
3. For each column, stack components by pasting their templates from `references/components.md` inside the `<th class="colspan…">`. Remove the column's `is-empty` class as soon as a component is inside.
4. For images, always supply a real `src`. If no real URL is available, use a placehold.co URL per `references/placeholders.md` — never leave a bare `[IMAGE_URL]` bracket. Include descriptive alt text on every image. If dark mode is requested, add both `acr-light-img` and `acr-dark-img` variants.
5. If offer decisioning is requested, keep the `data-source-uuid` but flag placeholder values in your reply.
6. Include a `<span class="preheader">` only if the user provided or requested preview text.
7. Do not add custom `<style>` blocks, external fonts, or tracking pixels unless explicitly requested — they often break the editor.

## 9. Editing / Retrofit Workflow

When the user supplies existing HTML (or a screenshot) and wants it to become AJO-editable:

1. Create the output folder before writing anything. Use the source file's base name as the slug (e.g. `steam` from `steam.html`, `screenshot` from a provided image), then append a datetime stamp: `output/<slug>-YYYYMMDD-HHmmss/`. Run `mkdir -p` on that path. All outputs for this run go inside it.
2. Verify the skeleton matches §2. Replace `<html>`, `<body>`, and the outer container if they don't.
2. Replace the head with the canonical 5-block payload (preserve only user-meaningful extras like `<title>`).
3. Walk the body and map each row to a structure id. If a row uses custom widths, use `n-n-column` and attach `colspan-n` with inline widths.
4. Map each inner block to a component. Unrepresentable content goes into an `html` component.
5. Unwrap any nested structures — AJO only supports one level. Flatten them into sibling structures, or move the inner layout into a `grid` component inside a single column.
6. Add `is-empty` wherever columns or components are empty.
7. Re-add MSO wrappers for button / image / divider / social / container if they were stripped.

## 10. Output Rules

When you deliver HTML:

1. Output a **single complete HTML file**, not a partial snippet, unless the user explicitly asks for just a fragment.
2. Keep the head block intact. Do not minify further or reformat.
3. Do not add a `<title>` unless asked; the editor does not need one.
4. Do not wrap the file in markdown code fences if the user is going to paste it into a file — deliver raw HTML. Code fences are fine inside chat answers.
5. **All output files go in a timestamped folder** — `output/<slug>-YYYYMMDD-HHmmss/`. This applies to every workstream (§8, §9, §12). The slug comes from the campaign name, source filename, or domain. Never write files directly into `output/` without a subfolder.
6. After the file, in prose, list every placehold.co image that needs a real asset, every `[URL]` link href, any unfilled offer UUIDs, and social handles that were inferred rather than extracted.

Reference files in this skill:
- `references/head-template.md` — the exact head payload.
- `references/structures.md` — every structure layout ready to paste.
- `references/components.md` — every component ready to paste.
- `references/font-map.md` — web font → email-safe font stack mapping.
- `references/brand-profile-template.md` — schema for the brand profile markdown.
- `references/placeholders.md` — placehold.co URL format, sizing reference, and usage rules.

---

## 11. Visual Verification (Playwright)

After writing the HTML file to disk, take a screenshot to visually confirm the email renders correctly before reporting completion.

### 11.1 Install Check

Run this first — installs Playwright and the Chromium browser only if not already present:

```bash
node -e "require('playwright')" 2>/dev/null || (npm install playwright && npx playwright install chromium)
```

### 11.2 Screenshot

Replace `OUTPUT_FILE` with the actual path of the HTML file you wrote (e.g. `output/steam.html`).

```bash
node -e "
const { chromium } = require('playwright');
const { pathToFileURL } = require('url');
const path = require('path');
const fs = require('fs');
const outputFile = process.env.OUTPUT_FILE || 'output/email.html';
const previewFile = outputFile.replace(/\.html$/, '_preview.png');
fs.mkdirSync(path.dirname(previewFile), { recursive: true });
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setViewportSize({ width: 750, height: 800 });
  await page.goto(pathToFileURL(path.resolve(outputFile)).href);
  await page.screenshot({ path: previewFile, fullPage: true });
  await browser.close();
  console.log('Screenshot saved to ' + previewFile);
})();
" OUTPUT_FILE=output/steam.html
```

Set `OUTPUT_FILE` to match the actual file written. The preview PNG is saved alongside the HTML file with a `_preview.png` suffix.

### 11.3 What to Check

- No raw `[PLACEHOLDER]` strings visible — flag any that remain.
- Column widths look correct for the chosen structure layout.
- Images render (or show alt text if URLs are placeholders).
- No stacked/broken layout caused by a missing `colspan*` class.

Share the screenshot path with the user so they can open it locally.

---

## 12. Brand Extraction Workflow (Website → Email)

Use this workflow when the user points at a website and asks you to learn its design, brand, colors, or messaging before generating an email.

### 12.1 Prerequisites

Install Playwright and sharp if not already present:

```bash
node -e "require('playwright')" 2>/dev/null || (npm install playwright && npx playwright install chromium)
node -e "require('sharp')" 2>/dev/null || npm install sharp
```

### 12.2 Step 1 — Crawl and Extract

Run the extraction script, setting `TARGET_URL` to the site:

```bash
TARGET_URL=https://example.com node skill/ajo-email/scripts/extract-brand.js
```

This crawls the homepage and up to 5 additional internal pages (prioritising `/about`, `/brand`, `/story`, `/products`, etc.), extracts CSS custom properties, computed styles, fonts, copy, logo URLs, and social links. Outputs:

- `output/<domain>-YYYYMMDD-HHmmss/brand_raw.json` — all extracted data
- `output/<domain>-YYYYMMDD-HHmmss/screenshot.png` — above-fold screenshot for visual reference

The script prints the exact output folder path — use that path for all subsequent steps.

#### 12.2a — Fallback when the crawl is blocked

Many sites (Cloudflare, aggressive bot detection, heavy SPA frameworks) will cause the script to time out or return a 403. If the script fails:

1. **Reuse the folder the script already created.** The script prints `Output folder: output/<domain>-YYYYMMDD-HHmmss/` as its very first line, and also echoes the path in the error message before exiting. Copy that path — do not create a new folder. If for some reason no folder was created (the script crashed before `mkdirSync`), create one now with `mkdir -p output/<domain>-YYYYMMDD-HHmmss/`.
2. **Fetch brand data via web search** — search for `"<Brand> brand colors hex"` and `"<Brand> fonts"` using WebSearch. Cross-reference at least two sources (brandpalettes.com, encycolorpedia.com, logotyp.us, official press kits).
3. **Fetch the site via WebFetch** — try `WebFetch` on the homepage with a prompt to extract headline copy, CTA text, social links, and any visible color/font clues from the markup. If this also 403s, fall back entirely to search results.
4. **Skip Step 2 (color refinement)** — `brand_colors.json` cannot be generated without a screenshot. Note this in the brand profile's Flags section.
5. **Proceed to Step 3 (synthesise brand profile)** — fill the template from `references/brand-profile-template.md` with what was gathered. Mark any field sourced from web search (not the live site) with a `*` and explain in Flags.
6. **Note the fallback in your response** — tell the user the crawl was blocked, which fields were inferred from third-party sources, and which may need manual verification.

### 12.3 Step 2 — Color Refinement

Run the color script, passing the screenshot path from the folder the crawl created:

```bash
SCREENSHOT=output/<domain>-YYYYMMDD-HHmmss/screenshot.png node skill/ajo-email/scripts/extract-colors.js
```

Outputs `brand_colors.json` into the same folder.

### 12.4 Step 3 — Synthesise Brand Profile

Read `brand_raw.json` and `brand_colors.json`, view the screenshot, then fill the template from `references/brand-profile-template.md`. Apply font mapping from `references/font-map.md` — never pass web font names through to email HTML.

Save the completed profile into the same timestamped folder:

```
output/<domain>-YYYYMMDD-HHmmss/COMPANY_brand.md
```

Where `COMPANY` is the brand name (e.g. `Adobe_brand.md`, `Stripe_brand.md`).

### 12.5 Step 4 — Generate Email

Proceed immediately with §8 (Generation Workflow), seeded from the brand profile. The output folder was already created by the crawl script — write the email HTML into it directly (skip the §8 folder-creation step since it already exists):

- Apply "Email Defaults" values from the profile as inline styles on structures and components
- Use the email-safe font stacks (not web font names) on all `text-container` and button elements
- Use extracted hero copy and CTA labels as starting-point content
- Insert the logo URL into an image component in the header structure; if no logo URL was extracted, generate a placehold.co URL per `references/placeholders.md` using brand colors
- For all other images without a real URL, generate placehold.co URLs using brand colors and descriptive labels — never leave bare `[IMAGE_URL]` brackets
- Wire extracted social URLs into the social component
- List any flags from the brand profile's "Flags & Notes" section in your response, including every placehold.co image that needs a real asset

### 12.6 Step 5 — Verify

Run the §11 Playwright verification step against the generated email file:

```bash
OUTPUT_FILE=output/<domain>-YYYYMMDD-HHmmss/email.html node -e "..."
```

The preview PNG saves as `email_preview.png` in the same folder.

### 12.7 Output Structure

All assets for a brand-extracted email live together in one timestamped folder:

```
output/<domain>-YYYYMMDD-HHmmss/
  screenshot.png          ← above-fold site screenshot
  brand_raw.json          ← raw crawl data
  brand_colors.json       ← sharp color analysis
  COMPANY_brand.md        ← synthesised brand profile
  email.html              ← generated AJO email
  email_preview.png       ← Playwright verification screenshot
```
