# Placeholder Images — placehold.co

When a real image URL is not available, use placehold.co to generate a visually meaningful placeholder that renders correctly in the Playwright preview. Never leave a bare `[IMAGE_URL]` bracket — always substitute a placehold.co URL.

## URL Format

```
https://placehold.co/WIDTHxHEIGHT/BGCOLOR/TEXTCOLOR?text=LABEL
```

| Parameter | Notes |
|---|---|
| `WIDTHxHEIGHT` | Pixel dimensions. Match the intended image size in the layout. |
| `BGCOLOR` | Background hex **without** the `#` (e.g. `221d1d`). Use a brand color. |
| `TEXTCOLOR` | Label text hex **without** `#`. Use a contrasting brand color. |
| `?text=LABEL` | Short descriptor. Use `+` for spaces (e.g. `?text=Hero+Image`). URL-encode other special characters. |

## Sizing Reference

| Usage | Recommended dimensions |
|---|---|
| Full-width hero | `750x500` |
| Full-width banner (shorter) | `750x300` |
| Half-width editorial image | `375x400` |
| 3-column product image | `220x280` |
| 4-column product image | `160x200` |
| Header logo (if no URL) | `180x40` |
| Thin accent banner | `750x120` |

## Color Usage

- Use **brand colors** extracted from the brand profile so the placeholder looks intentional in the preview.
- For dark-background sections, use the section background as `BGCOLOR` and a light brand color as `TEXTCOLOR`.
- For light-background sections, use white or a light brand neutral as `BGCOLOR` and the primary dark as `TEXTCOLOR`.

## Examples (Victoria's Secret)

```
Hero image (dark):
https://placehold.co/750x500/221d1d/f4c6cf?text=Hero+Image

Product image (light):
https://placehold.co/220x280/f5f5f6/221d1d?text=Product

Editorial half-width:
https://placehold.co/375x400/f5f5f6/221d1d?text=Editorial+Photo

Dark fragrance feature:
https://placehold.co/750x400/221d1d/d4b073?text=Fragrance+Campaign
```

## Rules

1. **Always use placehold.co** for any image without a supplied URL — never leave `[IMAGE_URL]` or an empty `src`.
2. **Match dimensions to the layout** using the sizing reference above.
3. **Use brand colors** from the brand profile (or from the brief if no brand profile exists).
4. **Label descriptively** — `Hero+Image`, `Product+Shot`, `Logo`, `Lifestyle+Photo` — so the user knows what to swap in.
5. **Flag every placeholder** in your post-delivery prose so the user knows which `src` values need replacing with real assets.
6. **Do not use placehold.co for the logo** if a real logo URL was extracted — always prefer the real URL.
