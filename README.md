# Ivory AJO Email Designer

A Claude Code project for generating, converting, and brand-extracting HTML emails compatible with the **Adobe Journey Optimizer (AJO) WYSIWYG email designer**.

AJO's editor requires a specific HTML dialect — `acr-*` classes, `data-*` attributes, MSO conditional wrappers — that generic email tools don't produce. This project packages that knowledge as a Claude skill and provides scripts for automated brand extraction.

---

## Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [Claude Code](https://claude.ai/code) CLI or desktop app
- The `ajo-email` skill installed (see below)

```bash
npm install
npx playwright install chromium
```

---

## Quick Start

### Install the skill

```bash
claude skill install skill/ajo-email-sonnet.skill
```

Use `ajo-email-opus.skill` if you're on the Opus model.

### Start the preview server

```bash
npm run preview
```

Then open `http://localhost:3000` — generated emails are served from the `output/` folder.

---

## Three Workstreams

### §8 — Generate (new email from a brief)

Describe the email you want and Claude will build it from scratch using AJO-compatible structures and components.

**Example prompt:**
> Create a promotional email for a spring sale — orange header, hero image, three category tiles, a promo band, and a dark footer with social links.

### §9 — Retrofit (existing HTML or screenshot → AJO)

Drop an existing email HTML file or screenshot into `input/` and Claude will convert it to AJO dialect.

**Example prompt:**
> Convert `input/my-email.html` to AJO format.

### §12 — Brand Extraction (website → brand profile → email)

Provide a URL and Claude will crawl it, extract colors/fonts/copy/social links, synthesise a brand profile, and generate a seeded email — all in one timestamped output folder.

**Example prompt:**
> Create an email from https://www.example.com/

Steps Claude runs automatically:
1. `TARGET_URL=https://example.com node skill/ajo-email/scripts/extract-brand.js`
2. `SCREENSHOT=output/<folder>/screenshot.png node skill/ajo-email/scripts/extract-colors.js`
3. Synthesise `COMPANY_brand.md`
4. Generate AJO email (§8) seeded from brand profile

---

## Project Structure

```
skill/
  ajo-email/                  ← skill source (edit here, then repack)
    SKILL.md                  ← authoritative spec for all workstreams
    references/
      head-template.md        ← verbatim AJO head block (5 style/MSO blocks)
      structures.md           ← all structure layout templates
      components.md           ← all component templates
      font-map.md             ← web font → email-safe stack mapping
      brand-profile-template.md
      placeholders.md         ← placehold.co URL format and sizing rules
    scripts/
      extract-brand.js        ← Playwright crawler for §12
      extract-colors.js       ← sharp dominant-color analysis
  ajo-email-sonnet.skill      ← packed skill for Sonnet
  ajo-email-opus.skill        ← packed skill for Opus
input/                        ← drop source files here (HTML, screenshots)
output/                       ← all generated emails land here (timestamped subfolders)
ajoContextRef/                ← AJO WYSIWYG reference screenshots and HTML samples
```

---

## Output Convention

Every run creates a timestamped subfolder inside `output/` — nothing is ever written directly to `output/`.

| Workstream | Folder pattern |
|---|---|
| §8 Generate | `output/<campaign-slug>-YYYYMMDD-HHmmss/` |
| §9 Retrofit | `output/<source-filename>-YYYYMMDD-HHmmss/` |
| §12 Brand Extraction | `output/<domain>-YYYYMMDD-HHmmss/` |

---

## Repacking the Skill

After editing anything inside `skill/ajo-email/`, repack both `.skill` files:

```powershell
# Windows PowerShell (run from the skill/ directory)
cd skill
Compress-Archive -Path ajo-email -DestinationPath ajo-email-sonnet.zip -CompressionLevel Optimal -Force
Move-Item -Force ajo-email-sonnet.zip ajo-email-sonnet.skill
Compress-Archive -Path ajo-email -DestinationPath ajo-email-opus.zip -CompressionLevel Optimal -Force
Move-Item -Force ajo-email-opus.zip ajo-email-opus.skill
```

```bash
# macOS / Linux (run from the skill/ directory)
cd skill
zip -r ajo-email-sonnet.skill ajo-email
zip -r ajo-email-opus.skill ajo-email
```

---

## Key Rules (Never Violate)

- **Always invoke the skill** — never generate AJO HTML without loading it first
- **Timestamped output folders** — every workstream, every run
- **placehold.co for missing images** — never leave bare `[IMAGE_URL]` brackets
- **Email-safe fonts only** — map web fonts via `references/font-map.md`
- **Playwright verification** — always take a preview screenshot after generating
- **AJO dialect** — `acr-*` classes, MSO wrappers, single-level structures only
