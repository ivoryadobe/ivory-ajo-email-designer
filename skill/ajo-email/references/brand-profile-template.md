# Brand Profile Template

When generating a brand profile from extracted data, fill every field below. Save the result as `output/<domain>/COMPANY_brand.md`. Use `—` for any field that could not be determined from the crawl.

---

# [Company Name] Brand Profile

**Source URL:** [https://example.com]  
**Pages crawled:** [n]  
**Extracted:** [YYYY-MM-DD]

---

## Colors

Sourced from CSS custom properties and computed styles. Cross-referenced with `brand_colors.json` from sharp analysis where CSS was insufficient.

| Role | Hex | Notes |
|---|---|---|
| Primary | `#______` | Main brand / CTA background |
| Secondary | `#______` | Supporting accent or secondary CTA |
| Accent | `#______` | Highlight, links, hover states |
| Background | `#______` | Page / email body background |
| Surface | `#______` | Card / section background (if distinct from body) |
| Text (primary) | `#______` | Body copy |
| Text (heading) | `#______` | H1/H2 color (if different from body) |
| Text (on primary) | `#______` | Text color when placed on primary background |

---

## Typography

| Role | Web font (original) | Email-safe stack | Weight | Size |
|---|---|---|---|---|
| Heading | [e.g. Playfair Display] | `Georgia, 'Times New Roman', serif` | [e.g. 700] | [e.g. 32px] |
| Body | [e.g. Inter] | `Arial, Helvetica, sans-serif` | [e.g. 400] | [e.g. 16px] |
| CTA / Button | [e.g. Inter] | `Arial, Helvetica, sans-serif` | [e.g. 600] | [e.g. 14px] |

> Font mapping applied per `references/font-map.md`. Original font noted for fidelity.

---

## Button Style

| Property | Value |
|---|---|
| Background | `#______` |
| Text color | `#______` |
| Border | [e.g. none / `2px solid #333`] |
| Border radius | [e.g. `4px` / `24px` / `0`] |
| Style | [filled / outline / ghost] |

---

## Logo

| | |
|---|---|
| URL | [direct image src, or `—` if SVG-only / not extractable] |
| Format | [PNG / SVG / —] |
| Usage note | [e.g. "white version on dark header", "color version on white"] |

---

## Voice & Tone

[2–3 sentence description of the brand's communication style, inferred from hero headlines, CTA copy, and page content. E.g.: "Direct and confident. Short declarative sentences. Action-oriented CTAs. No filler words."]

---

## Key Messaging

| | |
|---|---|
| Hero headline | "[extracted or —]" |
| Sub-headline | "[extracted or —]" |
| Primary CTA label | "[extracted or —]" |
| Tagline / slogan | "[extracted or —]" |

---

## Social Channels

| Platform | URL |
|---|---|
| Facebook | |
| Instagram | |
| Twitter / X | |
| LinkedIn | |
| YouTube | |
| TikTok | |
| Pinterest | |

Remove rows for platforms not present.

---

## Email Defaults

Pre-filled values ready to apply directly when generating the AJO email:

```
Structure background:   #______
Header background:      #______
Body background:        #______
Footer background:      #______
Heading font-family:    [email-safe stack]
Body font-family:       [email-safe stack]
Heading color:          #______
Body text color:        #______
Link color:             #______
Button background:      #______
Button text color:      #______
Button border-radius:   ___px
Divider color:          #______
Logo src:               [url or —]
```

---

## Flags & Notes

List anything ambiguous, missing, or that needs the user's input before email generation:

- [ ] [e.g. Logo URL requires authentication — user should provide a CDN-hosted version]
- [ ] [e.g. No offer UUID provided — placeholder used]
- [ ] [e.g. Script font (Pacifico) mapped to Georgia — consider providing logo-as-image for brand wordmark]
