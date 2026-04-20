# output/

All generated files land here automatically. Never write directly into this folder — every run creates its own timestamped subfolder.

## Folder naming convention

| Workstream | Pattern | Example |
|---|---|---|
| §8 Generate | `<campaign-slug>-YYYYMMDD-HHmmss/` | `spring-sale-20260420-143000/` |
| §9 Retrofit | `<source-filename>-YYYYMMDD-HHmmss/` | `my-email-20260420-143000/` |
| §12 Brand Extraction | `<domain>-YYYYMMDD-HHmmss/` | `homedepot.com-20260420-143000/` |

## What each subfolder contains

**§8 / §9 output:**
- `*.html` — the AJO-compatible email

**§12 output (brand extraction):**
- `brand_raw.json` — raw crawl data from extract-brand.js
- `brand_colors.json` — dominant color analysis from extract-colors.js
- `screenshot.png` — above-fold homepage screenshot
- `COMPANY_brand.md` — synthesised brand profile
- `*.html` — the generated AJO email seeded from the brand profile

## Preview server

Run `npm run preview` from the project root. Files are served at:

```
http://localhost:3000/output/<folder>/<file>.html
```
