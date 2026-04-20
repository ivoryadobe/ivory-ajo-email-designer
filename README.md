# Ivory AJO Email Designer

A Claude Code project for generating, converting, and brand-extracting HTML emails compatible with the **Adobe Journey Optimizer (AJO) WYSIWYG email designer**.

AJO's editor requires a specific HTML dialect — `acr-*` classes, `data-*` attributes, MSO conditional wrappers — that generic email tools don't produce. This project packages that knowledge as a Claude skill and provides scripts for automated brand extraction.

---

## Prerequisites

### 1. Node.js (v18 or later)

Skip this step if you already have Node.js. To check:

```bash
node --version
```

If you see a version number (e.g. `v22.x.x`), you're good. If not:

**macOS:**
```bash
# Option A — installer: download the LTS package from https://nodejs.org
# Option B — Homebrew (recommended if you already use Homebrew):
brew install node
```

**Windows:**
- Download the LTS installer from [nodejs.org](https://nodejs.org) and run it.
- Accept all defaults. The installer adds `node` and `npm` to your PATH automatically.
- Open a new terminal after installing and verify:

```powershell
node --version
npm --version
```

---

### 2. Git

Skip this step if you already have Git. To check:

```bash
git --version
```

If you see a version number, you're good. If not:

**macOS:**
```bash
# Git ships with Xcode Command Line Tools — run this and follow the prompt:
xcode-select --install

# Or install via Homebrew:
brew install git
```

**Windows:**
- Download Git for Windows from [git-scm.com](https://git-scm.com) and run the installer.
- Recommended settings: use the default editor, select "Git from the command line and also from 3rd-party software", and leave everything else as default.

---

### 3. Claude Code

Skip this step if you already have Claude Code installed. To check:

```bash
claude --version
```

If you see a version number, you're good. If not:

- Download from [claude.ai/code](https://claude.ai/code) — available as a CLI, desktop app, or VS Code / JetBrains extension.
- Sign in with your Anthropic account after installing.

---

## Setup

Choose whichever path fits how you work.

---

### Path A — Standard (terminal first)

**1. Clone the repository**

```bash
git clone https://github.com/ivoryadobe/ivory-ajo-email-designer.git
cd ivory-ajo-email-designer
```

**2. Install Node dependencies**

```bash
npm install
```

**3. Install Playwright's Chromium browser**

One-time step (~170 MB):

```bash
npx playwright install chromium
```

**4. Install the AJO Email skill**

One-time step per machine — the skill persists across all Claude Code sessions once installed:

```bash
claude skill install skill/ajo-email-sonnet.skill
```

Use `ajo-email-opus.skill` if you're running on the Opus model.

**5. Open the project in Claude Code**

```bash
claude
```

---

### Path B — Start from Claude Code

If you prefer to stay inside Claude Code from the start:

**1. Create an empty folder for the project and open it in Claude Code**

Create a folder wherever you keep your projects, then open it in Claude Code — either via the desktop app (File → Open Folder) or from your terminal:

```bash
mkdir ivory-ajo-email-designer
cd ivory-ajo-email-designer
claude
```

**2. Run all setup commands in the Claude Code terminal**

Once Claude Code is open, use its built-in terminal to run:

```bash
git clone https://github.com/ivoryadobe/ivory-ajo-email-designer.git .
npm install
npx playwright install chromium
claude skill install skill/ajo-email-sonnet.skill
```

> Note the `.` at the end of the `git clone` command — it clones into the current folder rather than creating a subfolder.

Claude Code will automatically pick up `CLAUDE.md` and you're ready to go.

---

## Quick Start

### Start the preview server

```bash
npm run preview
```

Then open `http://localhost:3000` in your browser. Generated emails are served from the `output/` folder at:

```
http://localhost:3000/output/<folder>/<file>.html
```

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

**Windows (PowerShell, run from the `skill/` directory):**
```powershell
cd skill
Compress-Archive -Path ajo-email -DestinationPath ajo-email-sonnet.zip -CompressionLevel Optimal -Force
Move-Item -Force ajo-email-sonnet.zip ajo-email-sonnet.skill
Compress-Archive -Path ajo-email -DestinationPath ajo-email-opus.zip -CompressionLevel Optimal -Force
Move-Item -Force ajo-email-opus.zip ajo-email-opus.skill
```

**macOS / Linux (run from the `skill/` directory):**
```bash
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
