# AJO Head Block — Paste Verbatim

This is the exact 5-block head payload AJO expects. Paste it verbatim between `<head>` (after the `<meta>` tags) and `</head>`.

- Do NOT rename any `data-name` attribute — the editor keys on those.
- Do NOT reorder the blocks.
- Do NOT remove the final MSO conditional (`<!--[if gte mso 9]>…<![endif]-->`).
- Do NOT expand, re-minify, or lint the CSS.

The minimum `<meta>` tags that sit above this block:

```html
<meta charset="utf-8">
<meta name="content-version" content="3.3.52">
<meta name="x-apple-disable-message-reformatting">
<meta name="viewport" content="width=device-width,initial-scale=1.0">
```

---

## Block 1 — `default`

Base resets, `colspan*` width declarations, headings, visibility helpers, dark-image default hide.

```html
<style data-name="default" type="text/css">body{font-family:sans-serif;margin:0 !important;padding:0 !important;background:#FFFFFF;min-width:750px;}td,th{padding:0;}th{font-weight:normal;text-align:left;}.acr-fragment,.acr-component{padding:0;}.acr-fragment img,.acr-component img{vertical-align:middle;}.divider-container{padding:5px 0;font-size:0;}.text-container p{margin:0;}.text-container ul,.text-container ol{padding-left:40px;}.image-container{line-height:0;}.acr-tmp-component img,.image-container img{height:auto;}.button-container a{text-decoration:none;color:inherit;}.acr-structure{background-size:auto;background-repeat:no-repeat;}.structure__table{table-layout:fixed;margin:0 auto;border-spacing:0;background-size:auto;background-repeat:no-repeat;}.colspan1,.colspan2,.colspan3,.colspan4,.colspan33,.colspan66,.colspan-n{background-size:auto;background-repeat:no-repeat;box-sizing:border-box;}.colspan1{width:100%;}.colspan2{width:50%;}.colspan3{width:75%;}.colspan4{width:25%;}.colspan33{width:33%;}.colspan66{width:66%;}.acr-grid-column{box-sizing:border-box;}.component-social-container{width:100%;text-align:center;}span.preheader{display:none !important;visibility:hidden;opacity:0;}.ExternalClass{width:100%;}.ExternalClass,.ExternalClass p,.ExternalClass span,.ExternalClass font,.ExternalClass td,.ExternalClass div{line-height:100%;}h1,h2,h3,h4,h5{display:block;font-weight:bold;}h1{font-size:24px;margin:19px 0;}h2{font-size:24px;margin:20px 0;}h3{font-size:19px;margin:19px 0;}h4{font-size:16px;margin:21px 0;}h5{font-size:13px;margin:22px 0;}h6{font-size:11px;margin:25px 0;}@media (min-width:500px){.is-desktop-hidden,.is-mobile-visible{display:none !important;}.is-desktop-visible{display:block !important;}th.is-desktop-visible{display:table-cell !important;}}.acr-dark-img{display:none;}</style>
```

## Block 2 — `grid`

Rules for the Grid component and its mobile-stacking behavior.

```html
<style data-name="grid" type="text/css">.acr-grid-table{width:100%;table-layout:fixed;border-spacing:0;}.acr-grid-column,.acr-repeat-grid-column{box-sizing:border-box;}@media screen and (max-width: 500px){.acr-grid-table td{display:block;min-width:100%;}}</style>
```

## Block 3 — `media-default-max-width-500px`

The 500 px mobile breakpoint. Stacks all `colspan*` columns, swaps mobile/desktop visibility.

```html
<style data-name="media-default-max-width-500px" type="text/css">@media screen and (max-width: 500px){body,#acr-body{width:100%!important;min-width:0!important;}.structure__table{width:100%!important;}.colspan1,.colspan2,.colspan3,.colspan4,.colspan33,.colspan66,.colspan-n{display:block!important;min-width:100%;}.is-mobile-hidden,.is-desktop-visible{display:none!important;}.is-mobile-visible{display:block!important;}}</style>
```

## Block 4 — `media-custom-prefers-color-scheme-dark`

Swaps `.acr-light-img` and `.acr-dark-img` when the OS is in dark mode.

```html
<style data-name="media-custom-prefers-color-scheme-dark" type="text/css">@media (prefers-color-scheme: dark){.acr-dark-img{display:inline-block!important;}.acr-light-img{display:none!important;}}</style>
```

## Block 5 — MSO Conditional (`acrite-mso-css`)

Outlook/Word rendering overrides. Must stay inside the MSO conditional comment.

```html
<!--[if gte mso 9]><style acrite-mso-css="true">.image-container div {  display: block;}.structure__table td {  padding: 0;  border: none;}.button-container {  border: none !important;  padding: 0 !important;  margin: 0 !important;  line-height: normal !important;}.acr-structure {  margin: 0 !important;}.acr-component, .acr-tmp-component {  margin: 0 !important;  border: none !important;}.acr-fragment {  margin: 0 !important;  border: none !important;}.colspan1, .colspan2, .colspan3, .colspan4, .colspan33, .colspan66, .colspan-n {  box-sizing: border-box !important;}.acr-grid-column {  box-sizing: border-box !important;}.divider-mso-hidden {  border: none !important;}.structure__table {  mso-table-lspace: 0pt !important;  mso-table-rspace: 0pt !important;}span.preheader {  mso-hide: all;}.mso-is-desktop-hidden,.mso-is-desktop-hidden table {  mso-hide: all;}</style><![endif]-->
```

---

## Full Head Skeleton

For convenience, the entire `<head>` as a single block:

```html
<head>
<meta charset="utf-8">
<meta name="content-version" content="3.3.52">
<meta name="x-apple-disable-message-reformatting">
<meta name="viewport" content="width=device-width,initial-scale=1.0">
<style data-name="default" type="text/css">body{font-family:sans-serif;margin:0 !important;padding:0 !important;background:#FFFFFF;min-width:750px;}td,th{padding:0;}th{font-weight:normal;text-align:left;}.acr-fragment,.acr-component{padding:0;}.acr-fragment img,.acr-component img{vertical-align:middle;}.divider-container{padding:5px 0;font-size:0;}.text-container p{margin:0;}.text-container ul,.text-container ol{padding-left:40px;}.image-container{line-height:0;}.acr-tmp-component img,.image-container img{height:auto;}.button-container a{text-decoration:none;color:inherit;}.acr-structure{background-size:auto;background-repeat:no-repeat;}.structure__table{table-layout:fixed;margin:0 auto;border-spacing:0;background-size:auto;background-repeat:no-repeat;}.colspan1,.colspan2,.colspan3,.colspan4,.colspan33,.colspan66,.colspan-n{background-size:auto;background-repeat:no-repeat;box-sizing:border-box;}.colspan1{width:100%;}.colspan2{width:50%;}.colspan3{width:75%;}.colspan4{width:25%;}.colspan33{width:33%;}.colspan66{width:66%;}.acr-grid-column{box-sizing:border-box;}.component-social-container{width:100%;text-align:center;}span.preheader{display:none !important;visibility:hidden;opacity:0;}.ExternalClass{width:100%;}.ExternalClass,.ExternalClass p,.ExternalClass span,.ExternalClass font,.ExternalClass td,.ExternalClass div{line-height:100%;}h1,h2,h3,h4,h5{display:block;font-weight:bold;}h1{font-size:24px;margin:19px 0;}h2{font-size:24px;margin:20px 0;}h3{font-size:19px;margin:19px 0;}h4{font-size:16px;margin:21px 0;}h5{font-size:13px;margin:22px 0;}h6{font-size:11px;margin:25px 0;}@media (min-width:500px){.is-desktop-hidden,.is-mobile-visible{display:none !important;}.is-desktop-visible{display:block !important;}th.is-desktop-visible{display:table-cell !important;}}.acr-dark-img{display:none;}</style>
<style data-name="grid" type="text/css">.acr-grid-table{width:100%;table-layout:fixed;border-spacing:0;}.acr-grid-column,.acr-repeat-grid-column{box-sizing:border-box;}@media screen and (max-width: 500px){.acr-grid-table td{display:block;min-width:100%;}}</style>
<style data-name="media-default-max-width-500px" type="text/css">@media screen and (max-width: 500px){body,#acr-body{width:100%!important;min-width:0!important;}.structure__table{width:100%!important;}.colspan1,.colspan2,.colspan3,.colspan4,.colspan33,.colspan66,.colspan-n{display:block!important;min-width:100%;}.is-mobile-hidden,.is-desktop-visible{display:none!important;}.is-mobile-visible{display:block!important;}}</style>
<style data-name="media-custom-prefers-color-scheme-dark" type="text/css">@media (prefers-color-scheme: dark){.acr-dark-img{display:inline-block!important;}.acr-light-img{display:none!important;}}</style>
<!--[if gte mso 9]><style acrite-mso-css="true">.image-container div {  display: block;}.structure__table td {  padding: 0;  border: none;}.button-container {  border: none !important;  padding: 0 !important;  margin: 0 !important;  line-height: normal !important;}.acr-structure {  margin: 0 !important;}.acr-component, .acr-tmp-component {  margin: 0 !important;  border: none !important;}.acr-fragment {  margin: 0 !important;  border: none !important;}.colspan1, .colspan2, .colspan3, .colspan4, .colspan33, .colspan66, .colspan-n {  box-sizing: border-box !important;}.acr-grid-column {  box-sizing: border-box !important;}.divider-mso-hidden {  border: none !important;}.structure__table {  mso-table-lspace: 0pt !important;  mso-table-rspace: 0pt !important;}span.preheader {  mso-hide: all;}.mso-is-desktop-hidden,.mso-is-desktop-hidden table {  mso-hide: all;}</style><![endif]-->
</head>
```
