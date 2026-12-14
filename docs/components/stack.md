# Stack

CSS only — no component: spacing between blocks, without margins. A column by
default; `.row` lays the items in a wrapping, centered row.

```html
<div class="stack">…blocks, 1rem apart…</div>
<div class="stack row">…buttons, 0.5rem apart, wrapping…</div>
<div class="stack row end"><button class="button">Cancel</button><button class="button main plain">Save</button></div>
```

## Modifiers

| Class      | Description                                                              |
| ---------- | ------------------------------------------------------------------------ |
| `.row`     | Horizontal, wrapping, centered (default gap `s`)                         |
| `.end`     | Items pushed to the inline end                                           |
| `.between` | Items spread across the row with space between them                      |
| `.nowrap`  | A row that stays on one line                                             |
| `.fill`    | Takes the remaining height of a column (a `screen` page, a filled Panel) |
| `.divided` | A rule between the items of a column, the gap above and below it         |
| `.small`   | Gap one step down: `s` (row: `xs`)                                       |
| `.large`   | Gap one step up: `l` (row: `m`)                                          |

## Custom properties

| Variable         | Default                                           |
| ---------------- | ------------------------------------------------- |
| `--od-stack-gap` | `var(--od-space-m)` (`.row`: `var(--od-space-s)`) |
