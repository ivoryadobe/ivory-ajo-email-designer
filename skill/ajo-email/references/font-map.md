# Email-Safe Font Mapping

Web fonts do not render reliably in email clients. Map any extracted web font to the closest email-safe equivalent before applying it to generated email HTML.

## Mapping Table

| Extracted web font(s) | Category | Email-safe stack |
|---|---|---|
| Inter, Roboto, Open Sans, Lato, Source Sans Pro, Nunito, Noto Sans, DM Sans, Mulish | Humanist / grotesque sans | `Arial, Helvetica, sans-serif` |
| Montserrat, Poppins, Raleway, Futura, Josefin Sans, Urbanist, Outfit | Geometric sans | `Arial, Helvetica, sans-serif` |
| Oswald, Barlow Condensed, Bebas Neue | Condensed sans | `Arial Narrow, Arial, Helvetica, sans-serif` |
| Georgia (already safe), Playfair Display, Merriweather, Lora, EB Garamond, Libre Baskerville | Serif / editorial | `Georgia, 'Times New Roman', Times, serif` |
| Cormorant Garamond, Crimson Pro, Source Serif | Elegant serif | `Georgia, 'Times New Roman', Times, serif` |
| Courier New (already safe), Source Code Pro, Fira Code, JetBrains Mono, IBM Plex Mono | Monospace | `'Courier New', Courier, monospace` |
| Pacifico, Dancing Script, Great Vibes, Lobster | Script / display | `Georgia, 'Times New Roman', Times, serif` (closest safe; note in brand profile) |

## Rules

1. **Always map — never pass web font names through to email HTML.** Clients that don't load the font will fall back to the system default, which may look nothing like the brand.
2. **Apply the stack to both heading and body styles** as separate values — they may map differently (e.g. a brand using Playfair Display for headings and Inter for body maps to `Georgia` + `Arial` respectively).
3. **Note the original font name in the brand profile** under "Typography" so it's clear what the brand intends, even though the email uses the safe equivalent.
4. **For script/display fonts**, flag in your response that the email font is an approximation and suggest the user embed a logo-as-image for any type-as-brand-asset usage.
