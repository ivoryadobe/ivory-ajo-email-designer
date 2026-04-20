# AJO Component Templates

Every block below is a ready-to-paste component. Drop it inside a `<th class="colspanX">` cell in a structure. Multiple components can stack vertically inside the same column.

Required on every component's outer `<div>`:
- Class list starts with **both** `acr-fragment` and `acr-component`.
- `data-component-id` — identifies the type.
- `data-lock-type="editable"`.
- `data-contenteditable="false"`. Inner editable regions (text-container, button label span) get `data-contenteditable="true"`.
- `data-has-int-mso-hack="true"` only on components that include MSO conditional wrappers (button, image, social, divider).

Nine components total, matching the AJO designer's "Contents" panel: Container, Button, Text, Divider, Html, Image, Social, Offer decision, Grid.

---

## Container — `data-component-id="container"`

A passthrough wrapper for grouping and adding padding/background. The `container-wrapper` div holds child HTML. Add `is-empty` to `container-wrapper` when empty.

```html
<div class="acr-fragment acr-component" data-component-id="container" style="padding:10px;" data-lock-type="editable" data-contenteditable="false">
  <!--[if mso]><table cellpadding="0" cellspacing="0" border="0" width="100%"><tr><td style="padding: 10px;" ><![endif]-->
  <div class="container-wrapper is-empty"></div>
  <!--[if mso]></td></tr></table><![endif]-->
</div>
```

Populated example:

```html
<div class="acr-fragment acr-component" data-component-id="container" style="padding:20px;background-color:#F3F3F3;" data-lock-type="editable" data-contenteditable="false">
  <!--[if mso]><table cellpadding="0" cellspacing="0" border="0" width="100%"><tr><td style="padding: 20px;background-color:#F3F3F3;" ><![endif]-->
  <div class="container-wrapper">
    <p>Any child HTML goes here.</p>
  </div>
  <!--[if mso]></td></tr></table><![endif]-->
</div>
```

---

## Button — `data-component-id="button:2"`

The id is literally `button:2` (colon included). Uses a VML `v:roundrect` for Outlook and an HTML `div.button-container` fallback for modern clients. Edit `href`, button label, colors, border-radius, width, and height.

```html
<div class="acr-fragment acr-component" data-component-id="button:2" style="width:100%;text-align:center;" data-has-int-mso-hack="true" data-lock-type="editable" data-contenteditable="false">
  <!--[if mso]><table cellpadding="0" cellspacing="0" border="0" width="140"><tr><td style="text-align: center;" ><v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" style="height:22.5pt; width:106.5pt; v-text-anchor:middle;" arcsize="50%" fillcolor="none" strokeweight="0.75pt" strokecolor="rgb(39, 39, 39)"><v:stroke dashstyle="solid" /><v:textbox inset="0,0,0,0"><center style="color:rgb(39, 39, 39); font-family:sans-serif; font-size:16px; text-align:center;"><![endif]-->
  <a href="#" class="arc-link" style="text-decoration:none;">
    <div class="button-container" style="width:140px;text-align:center;margin:auto;max-width:100%;display:inline-block;border:2px solid rgb(39, 39, 39);border-radius:15px;height:28px;line-height:28px;" data-contenteditable="true">
      <span style="color:rgb(39, 39, 39);line-height:28px;" data-contenteditable="true">Button</span>
    </div>
  </a>
  <!--[if mso]></center></v:textbox></v:stroke></v:roundrect></td></tr></table><![endif]-->
</div>
```

When updating a button:
- Keep both the VML and HTML fallback in sync (colors, label, dimensions).
- Preserve `class="arc-link"` on the `<a>` and `class="button-container"` on the inner div.
- Keep `data-contenteditable="true"` on the label `<div>` and `<span>`.

---

## Text — `data-component-id="text"`

Rich-text content. Users can edit inside `text-container`. Allowed children: `<p>`, `<h1>`–`<h6>`, `<ul>`, `<ol>`, `<a>`, `<span>`, `<strong>`, `<em>`, `<br>`, etc.

```html
<div class="acr-fragment acr-component" data-component-id="text" data-lock-type="editable" data-contenteditable="false">
  <div class="text-container" data-contenteditable="true">
    <p>Please type your text here.</p>
  </div>
</div>
```

Populated example:

```html
<div class="acr-fragment acr-component" data-component-id="text" data-lock-type="editable" data-contenteditable="false">
  <div class="text-container" data-contenteditable="true">
    <h1 style="color:#222;font-family:sans-serif;">Welcome aboard</h1>
    <p style="color:#555;font-family:sans-serif;font-size:14px;line-height:1.5;">
      Thanks for joining. Here's what's next.
    </p>
  </div>
</div>
```

---

## Divider — `data-component-id="divider"`

Thin horizontal line. The outer div takes `divider-container` as an extra class. Uses a double-nested MSO table so Outlook renders a solid color strip.

```html
<div class="acr-fragment acr-component divider-container" data-component-id="divider" style="text-align:center;" data-has-int-mso-hack="true" data-lock-type="editable" data-contenteditable="false">
  <!--[if mso]><table cellpadding="0" cellspacing="0" border="0" width="100%"><tr><td valign="top" style="padding: 5px 0px;" ><table cellpadding="0" cellspacing="0" border="0" width="100%"><tr><td style="height: 1px; background-color: rgb(9, 90, 186); text-align: center;" ><![endif]-->
  <div class="divider-mso-hidden" style="border-top:1px solid #095ABA;width:100%;display:inline-block;height:0px;line-height:0px;font-size:0px;"> </div>
  <!--[if mso]></td></tr></table></td></tr></table><![endif]-->
</div>
```

To change the divider color: edit both the `border-top` on `.divider-mso-hidden` and the `background-color` inside the MSO comment. They must match.

---

## Html (raw) — `data-component-id="html"`

Raw-HTML escape hatch. Empty by default (keeps `is-empty`). Once content is placed, drop `is-empty`.

```html
<div class="acr-fragment acr-component is-empty" data-component-id="html" data-lock-type="editable" data-contenteditable="false"></div>
```

Populated:

```html
<div class="acr-fragment acr-component" data-component-id="html" data-lock-type="editable" data-contenteditable="false">
  <!-- any custom HTML here. The editor will not parse it further. -->
</div>
```

Use this only for things the other components cannot express (custom widgets, AMP snippets, countdown timers). Re-editability inside AJO will be limited to swapping the raw blob.

---

## Image — `data-component-id="image"`

Image block with MSO-safe wrapping. When empty, the editor renders a "Add image" placeholder via `<div class="component-image-container">`.

Empty (placeholder) form:

```html
<div class="acr-fragment acr-component image-container" data-component-id="image" style="width:100%;text-align:center;" data-has-int-mso-hack="true" data-lock-type="editable" data-contenteditable="false">
  <!--[if mso]><table cellpadding="0" cellspacing="0" border="0" width="100%"><tr><td style="text-align: center;" ><![endif]-->
  <!--[if mso]></td></tr></table><![endif]-->
  <div class="component-image-container" data-name="Add image"></div>
</div>
```

Populated form:

```html
<div class="acr-fragment acr-component image-container" data-component-id="image" style="width:100%;text-align:center;" data-has-int-mso-hack="true" data-lock-type="editable" data-contenteditable="false">
  <!--[if mso]><table cellpadding="0" cellspacing="0" border="0" width="100%"><tr><td style="text-align: center;" ><![endif]-->
  <img src="https://example.com/hero.jpg" alt="Product hero shot" style="max-width:600px;height:auto;display:block;margin:0 auto;">
  <!--[if mso]></td></tr></table><![endif]-->
</div>
```

### Image — Dark-mode variant

Include two `<img>` tags. The light variant is shown by default, the dark variant is hidden by default and revealed by the `prefers-color-scheme: dark` media query in the head. **Only** `acr-light-img` and `acr-dark-img` class names are recognized — do not invent others.

```html
<div class="acr-fragment acr-component image-container" data-component-id="image" style="width:100%;text-align:center;" data-has-int-mso-hack="true" data-lock-type="editable" data-contenteditable="false">
  <!--[if mso]><table cellpadding="0" cellspacing="0" border="0" width="100%"><tr><td style="text-align: center;" ><![endif]-->
  <img class="acr-light-img" src="https://example.com/logo-light.png" alt="Logo" style="max-width:300px;height:auto;">
  <img class="acr-dark-img"  src="https://example.com/logo-dark.png"  alt="Logo" style="max-width:300px;height:auto;display:none;">
  <!--[if mso]></td></tr></table><![endif]-->
</div>
```

---

## Social — `data-component-id="social"`

A horizontal row of social-media icons. `data-social-theme` controls the rendered icon set; `"color"` is the default.

```html
<div class="acr-fragment acr-component" data-component-id="social" data-social-theme="color" style="width:100%;text-align:center;" data-has-int-mso-hack="true" data-lock-type="editable" data-contenteditable="false">
  <!--[if mso]><table cellpadding="0" cellspacing="0" border="0" width="100%"><tr><td style="text-align: center;" ><![endif]-->
  <table style="width:auto;display:inline-block;">
    <tbody>
      <tr class="component-social-container">
        <td style="padding:5px;">
          <a style="text-decoration:none;" href="https://www.facebook.com" data-component-social-icon-id="facebook">
            <img width="25" src="https://placehold.co/25/1877F2/ffffff/png?text=f" style="height:25px;width:25px;" alt="Facebook">
          </a>
        </td>
        <td style="padding:5px;">
          <a style="text-decoration:none;" href="https://www.instagram.com" data-component-social-icon-id="instagram">
            <img width="25" src="https://placehold.co/25/E1306C/ffffff/png?text=in" style="height:25px;width:25px;" alt="Instagram">
          </a>
        </td>
        <td style="padding:5px;">
          <a style="text-decoration:none;" href="https://www.youtube.com" data-component-social-icon-id="youtube">
            <img width="25" src="https://placehold.co/25/FF0000/ffffff/png?text=yt" style="height:25px;width:25px;" alt="YouTube">
          </a>
        </td>
      </tr>
    </tbody>
  </table>
  <!--[if mso]></td></tr></table><![endif]-->
</div>
```

Per-icon requirements:
- Parent `<a>` must have `data-component-social-icon-id` with one of: `facebook`, `instagram`, `twitter`, `linkedin`, `youtube`, `pinterest`, `tiktok`, `snapchat`, `whatsapp`.
- Use placehold.co `src` values so icons are always visible in preview. Replace with real branded icon URLs before sending.
- To add or remove icons, duplicate or delete entire `<td>` blocks inside `<tr class="component-social-container">`.

Placeholder colors by platform:

| Platform  | `src` |
|-----------|-------|
| facebook  | `https://placehold.co/25/1877F2/ffffff/png?text=f` |
| instagram | `https://placehold.co/25/E1306C/ffffff/png?text=in` |
| youtube   | `https://placehold.co/25/FF0000/ffffff/png?text=yt` |
| twitter   | `https://placehold.co/25/1DA1F2/ffffff/png?text=tw` |
| linkedin  | `https://placehold.co/25/0A66C2/ffffff/png?text=li` |
| pinterest | `https://placehold.co/25/E60023/ffffff/png?text=p` |
| tiktok    | `https://placehold.co/25/010101/ffffff/png?text=tt` |
| snapchat  | `https://placehold.co/25/FFFC00/010101/png?text=sc` |
| whatsapp  | `https://placehold.co/25/25D366/ffffff/png?text=wa` |

---

## Offer decision — `data-component-id="offer-decision"`

Personalization component that renders a decision from AJO Offer Decisioning. Empty at design time (`is-empty`).

```html
<div class="acr-fragment acr-component is-empty" data-component-id="offer-decision" data-lock-type="editable" data-source-uuid="fc6c7d55-2c14-4699-a797-7a5f94a8fa9d" data-contenteditable="false"></div>
```

`data-source-uuid` is required and identifies the offer-decision activity. If the user has not supplied a uuid, keep the placeholder and tell them to replace it.

---

## Grid — `data-component-id="grid"`

Secondary 2-D layout inside a single structure column. Use this when you need grid-within-a-column — structures themselves cannot nest. Every `acr-grid-column` cell needs an inline `width` percentage. Empty cells get `is-empty`.

```html
<div class="acr-fragment acr-component acr-grid" data-component-id="grid" data-lock-type="editable" data-contenteditable="false">
  <table class="acr-grid-table">
    <tbody>
      <tr>
        <td class="acr-grid-column is-empty" style="width:50%;"></td>
        <td class="acr-grid-column is-empty" style="width:50%;"></td>
      </tr>
      <tr>
        <td class="acr-grid-column is-empty" style="width:50%;"></td>
        <td class="acr-grid-column is-empty" style="width:50%;"></td>
      </tr>
    </tbody>
  </table>
</div>
```

Rules:
- Rows and columns are flexible — add or remove `<tr>` and `<td>` pairs as needed.
- Widths within a `<tr>` must sum to 100%.
- Grid cells can hold any of the other components (except another grid — do not nest grids).
- The head's `grid` style block provides the `display:block` mobile stacking.

---

## Stacking Components in a Column

Multiple components placed one after another inside the same `<th>` just stack vertically. Example: logo + text + button inside a single full-width column.

```html
<th class="colspan1">
  <!-- image -->
  <div class="acr-fragment acr-component image-container" data-component-id="image" style="width:100%;text-align:center;" data-has-int-mso-hack="true" data-lock-type="editable" data-contenteditable="false">
    <!--[if mso]><table cellpadding="0" cellspacing="0" border="0" width="100%"><tr><td style="text-align: center;" ><![endif]-->
    <img src="https://example.com/logo.png" alt="Logo" style="max-width:200px;height:auto;">
    <!--[if mso]></td></tr></table><![endif]-->
  </div>

  <!-- text -->
  <div class="acr-fragment acr-component" data-component-id="text" data-lock-type="editable" data-contenteditable="false">
    <div class="text-container" data-contenteditable="true">
      <h1>Welcome!</h1>
      <p>Thanks for signing up.</p>
    </div>
  </div>

  <!-- button -->
  <div class="acr-fragment acr-component" data-component-id="button:2" style="width:100%;text-align:center;" data-has-int-mso-hack="true" data-lock-type="editable" data-contenteditable="false">
    <!--[if mso]><table cellpadding="0" cellspacing="0" border="0" width="140"><tr><td style="text-align: center;" ><v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" style="height:22.5pt; width:106.5pt; v-text-anchor:middle;" arcsize="50%" fillcolor="none" strokeweight="0.75pt" strokecolor="rgb(39, 39, 39)"><v:stroke dashstyle="solid" /><v:textbox inset="0,0,0,0"><center style="color:rgb(39, 39, 39); font-family:sans-serif; font-size:16px; text-align:center;"><![endif]-->
    <a href="https://example.com/start" class="arc-link" style="text-decoration:none;">
      <div class="button-container" style="width:140px;text-align:center;margin:auto;max-width:100%;display:inline-block;border:2px solid rgb(39, 39, 39);border-radius:15px;height:28px;line-height:28px;" data-contenteditable="true">
        <span style="color:rgb(39, 39, 39);line-height:28px;" data-contenteditable="true">Get Started</span>
      </div>
    </a>
    <!--[if mso]></center></v:textbox></v:stroke></v:roundrect></td></tr></table><![endif]-->
  </div>
</th>
```

Notice: the `<th>` does **not** have `is-empty` (it contains components) and there are no structures nested inside components — flatness is preserved.
