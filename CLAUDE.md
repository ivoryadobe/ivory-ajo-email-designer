# Email Designer — Project Guide

This project builds and tests the `ajo-email` skill, which generates HTML emails compatible with the Adobe Journey Optimizer (AJO) WYSIWYG email designer.

## Always Use the Skill

All email work — generation, editing, brand extraction — must go through the `ajo-email` skill. Invoke it via the Skill tool whenever the user asks to create, edit, convert, or extract brand data for an AJO email. Do not generate AJO email HTML from memory; always load the skill so the reference files are available.

To install the skill if it isn't registered:
```bash
claude skill install skill/ajo-email-sonnet.skill
```

## Project Structure

```
skill/
  ajo-email/                  ← skill source (edit here, then repack)
    SKILL.md                  ← authoritative instructions for all workstreams
    references/
      head-template.md        ← verbatim AJO head block (5 style/MSO blocks)
      structures.md           ← all 9 structure layouts, ready to paste
      components.md           ← all 9 component templates, ready to paste
      font-map.md             ← web font → email-safe stack mapping
      brand-profile-template.md ← schema for COMPANY_brand.md
      placeholders.md         ← placehold.co URL format and sizing rules
    scripts/
      extract-brand.js        ← Playwright crawler for §12 brand extraction
      extract-colors.js       ← sharp dominant-color analysis
  ajo-email-sonnet.skill      ← packed skill for Sonnet (zip of ajo-email/)
  ajo-email-opus.skill        ← packed skill for Opus
input/                        ← source files provided by the user (HTML, screenshots)
output/                       ← all generated files (see Output Convention below)
ajoContextRef/                ← AJO WYSIWYG reference screenshots and HTML samples
```

## Output Convention

**Every run creates a timestamped subfolder inside `output/`.** Never write files directly into `output/`.

| Workstream | Folder pattern |
|---|---|
| §8 Generation (new email) | `output/<campaign-slug>-YYYYMMDD-HHmmss/` |
| §9 Retrofit (existing HTML/screenshot) | `output/<source-filename>-YYYYMMDD-HHmmss/` |
| §12 Brand Extraction (website → email) | `output/<domain>-YYYYMMDD-HHmmss/` (created by script) |

Each folder contains all files for that run: HTML, preview PNG, brand profile, raw data.

## Three Workstreams

### §8 — Generate (new email from brief)
User describes the email → create timestamped output folder → build layout as `acr-structure` rows → fill with components → use placehold.co for missing images → write HTML → run Playwright verification → deliver.

### §9 — Retrofit (existing HTML or screenshot → AJO)
User supplies HTML or a screenshot → create timestamped output folder → fix skeleton/head → map rows to structures → map blocks to components → flatten nested structures → add `is-empty` → restore MSO wrappers → write HTML → Playwright verify → deliver.

### §12 — Brand Extraction (website → brand profile → email)
User provides a URL:
1. `TARGET_URL=https://example.com node skill/ajo-email/scripts/extract-brand.js` — crawls homepage + up to 5 priority pages, creates timestamped output folder, saves `brand_raw.json` + `screenshot.png`
2. `SCREENSHOT=output/<folder>/screenshot.png node skill/ajo-email/scripts/extract-colors.js` — saves `brand_colors.json`
3. Synthesise `COMPANY_brand.md` from both files using `references/brand-profile-template.md`
4. Generate email (§8) seeded from brand profile, writing into the same folder
5. Playwright verify

## Repacking the Skill

After any edit to `skill/ajo-email/`, repack both `.skill` files:

```bash
cd skill
# Windows PowerShell:
Compress-Archive -Path ajo-email -DestinationPath ajo-email-sonnet.zip -CompressionLevel Optimal
Move-Item -Force ajo-email-sonnet.zip ajo-email-sonnet.skill
Compress-Archive -Path ajo-email -DestinationPath ajo-email-opus.zip -CompressionLevel Optimal
Move-Item -Force ajo-email-opus.zip ajo-email-opus.skill
```

## Key Rules (Never Violate)

- **Always use the skill** — never generate AJO HTML without loading it
- **Timestamped output folders** — every workstream, every run
- **placehold.co for missing images** — never leave bare `[IMAGE_URL]` brackets; use brand colors and descriptive labels per `references/placeholders.md`
- **Email-safe fonts only** — map web fonts via `references/font-map.md` before applying to HTML
- **Playwright verification** — always take a preview screenshot after generating; check for broken layouts, visible placeholders, and missing `colspan*` classes
- **AJO dialect** — `acr-*` classes, `data-structure-id`, `data-component-id`, MSO wrappers, single-level structures. Generic email HTML is not acceptable

## Dependencies

```bash
npm install          # sharp (image processing)
npm install playwright && npx playwright install chromium
```
