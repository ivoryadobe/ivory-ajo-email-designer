# AJO Structure Templates

Each block below is a complete `acr-structure` ready to paste directly inside `<div class="acr-container">`. Empty columns carry the `is-empty` class — drop it once you put a component in the column.

Nine structures total, matching the AJO designer's "Structures" panel (1:1, 1:2 Left, 1:3 Left, 2:1 Right, 2:2, 3:1 Right, 3:3, 4:4, n:n).

---

## 1:1 column — `1-1-column`

Single full-width column (100%).

```html
<div class="acr-structure" data-structure-id="1-1-column" data-structure-name="richtext.structure_1_1_column" data-lock-type="editable">
  <table class="structure__table" align="center" cellpadding="0" cellspacing="0" border="0" width="750">
    <tbody>
      <tr role="presentation">
        <th class="colspan1 is-empty"></th>
      </tr>
    </tbody>
  </table>
</div>
```

## 1:2 column Left — `1-2-column-left`

Narrow left (33%), wide right (66%).

```html
<div class="acr-structure" data-structure-id="1-2-column-left" data-structure-name="richtext.structure_1_2_column_left" data-lock-type="editable">
  <table class="structure__table" align="center" cellpadding="0" cellspacing="0" border="0" width="750">
    <tbody>
      <tr role="presentation">
        <th class="colspan33 is-empty"></th>
        <th class="colspan66 is-empty"></th>
      </tr>
    </tbody>
  </table>
</div>
```

## 1:3 column Left — `1-3-column-left`

Narrow left (25%), wide right (75%). Note the counterintuitive class names: `colspan4` = 25%, `colspan3` = 75%.

```html
<div class="acr-structure" data-structure-id="1-3-column-left" data-structure-name="richtext.structure_1_3_column_left" data-lock-type="editable">
  <table class="structure__table" align="center" cellpadding="0" cellspacing="0" border="0" width="750">
    <tbody>
      <tr role="presentation">
        <th class="colspan4 is-empty"></th>
        <th class="colspan3 is-empty"></th>
      </tr>
    </tbody>
  </table>
</div>
```

## 2:1 column Right — `2-1-column-right`

Wide left (66%), narrow right (33%).

```html
<div class="acr-structure" data-structure-id="2-1-column-right" data-structure-name="richtext.structure_2_1_column_right" data-lock-type="editable">
  <table class="structure__table" align="center" cellpadding="0" cellspacing="0" border="0" width="750">
    <tbody>
      <tr role="presentation">
        <th class="colspan66 is-empty"></th>
        <th class="colspan33 is-empty"></th>
      </tr>
    </tbody>
  </table>
</div>
```

## 2:2 column — `2-2-column`

Two equal 50% columns.

```html
<div class="acr-structure" data-structure-id="2-2-column" data-structure-name="richtext.structure_2_2_column" data-lock-type="editable">
  <table class="structure__table" align="center" cellpadding="0" cellspacing="0" border="0" width="750">
    <tbody>
      <tr role="presentation">
        <th class="colspan2 is-empty"></th>
        <th class="colspan2 is-empty"></th>
      </tr>
    </tbody>
  </table>
</div>
```

## 3:1 column Right — `3-1-column-right`

Wide left (75%), narrow right (25%).

```html
<div class="acr-structure" data-structure-id="3-1-column-right" data-structure-name="richtext.structure_3_1_column_right" data-lock-type="editable">
  <table class="structure__table" align="center" cellpadding="0" cellspacing="0" border="0" width="750">
    <tbody>
      <tr role="presentation">
        <th class="colspan3 is-empty"></th>
        <th class="colspan4 is-empty"></th>
      </tr>
    </tbody>
  </table>
</div>
```

## 3:3 column — `3-3-column`

Three equal columns. There is no dedicated `colspan33-each` class, so use `colspan-n` with inline widths that sum to 100%.

```html
<div class="acr-structure" data-structure-id="3-3-column" data-structure-name="richtext.structure_3_3_column" data-lock-type="editable">
  <table class="structure__table" align="center" cellpadding="0" cellspacing="0" border="0" width="750">
    <tbody>
      <tr role="presentation">
        <th class="colspan-n is-empty" style="width:33.33%;"></th>
        <th class="colspan-n is-empty" style="width:33.33%;"></th>
        <th class="colspan-n is-empty" style="width:33.34%;"></th>
      </tr>
    </tbody>
  </table>
</div>
```

## 4:4 column — `4-4-column`

Four equal 25% columns.

```html
<div class="acr-structure" data-structure-id="4-4-column" data-structure-name="richtext.structure_4_4_column" data-lock-type="editable">
  <table class="structure__table" align="center" cellpadding="0" cellspacing="0" border="0" width="750">
    <tbody>
      <tr role="presentation">
        <th class="colspan4 is-empty"></th>
        <th class="colspan4 is-empty"></th>
        <th class="colspan4 is-empty"></th>
        <th class="colspan4 is-empty"></th>
      </tr>
    </tbody>
  </table>
</div>
```

## n:n column — `n-n-column`

Custom widths. Use this whenever you need a layout that isn't one of the presets above. Every `<th>` takes `class="colspan-n"` plus inline `style="width:X%;"`. Widths must sum to 100%.

```html
<div class="acr-structure" data-structure-id="n-n-column" data-structure-name="richtext.structure_n_n_column" data-lock-type="editable">
  <table class="structure__table" align="center" cellpadding="0" cellspacing="0" border="0" width="750">
    <tbody>
      <tr role="presentation">
        <th class="colspan-n is-empty" style="width:20%;"></th>
        <th class="colspan-n is-empty" style="width:20%;"></th>
        <th class="colspan-n is-empty" style="width:20%;"></th>
        <th class="colspan-n is-empty" style="width:20%;"></th>
        <th class="colspan-n is-empty" style="width:20%;"></th>
      </tr>
    </tbody>
  </table>
</div>
```

---

## Column-Class Cheat Sheet

| Class        | Width   | Used in                                               |
|--------------|---------|-------------------------------------------------------|
| `colspan1`   | 100%    | 1:1 column                                            |
| `colspan2`   | 50%     | 2:2 column                                            |
| `colspan3`   | **75%** | 1:3 column Left (right cell), 3:1 column Right (left cell) |
| `colspan4`   | **25%** | 1:3 column Left (left cell), 3:1 column Right (right cell), 4:4 column |
| `colspan33`  | 33%     | 1:2 column Left (left), 2:1 column Right (right)      |
| `colspan66`  | 66%     | 1:2 column Left (right), 2:1 column Right (left)      |
| `colspan-n`  | custom  | 3:3 column, n:n column — needs inline `style="width:…%;"` |

Do not invent other `colspan*` names. Only these seven are recognized.

---

## Background & Padding on Structures

Inline styles on `acr-structure` and `colspan*` cells are allowed and common (e.g. `background-color`, `background-image`, `padding`). The editor preserves them. Keep them on the wrapper, not on the inner `<table>`.

Example: full-width row with a colored background.

```html
<div class="acr-structure" data-structure-id="1-1-column" data-structure-name="richtext.structure_1_1_column" data-lock-type="editable" style="background-color:#F3F3F3;padding:30px 0;">
  <table class="structure__table" align="center" cellpadding="0" cellspacing="0" border="0" width="750">
    <tbody>
      <tr role="presentation">
        <th class="colspan1" style="padding:0 20px;">
          <!-- components -->
        </th>
      </tr>
    </tbody>
  </table>
</div>
```
