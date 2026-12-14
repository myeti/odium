# Text

CSS only — no component: `.text` on any element (`<p>`, `<span>`, `<div>`)
removes its margin, and modifiers style secondary text.

```html
<p class="text muted">Updated 2 minutes ago</p>
<p class="text muted xsmall">ada@example.com</p>
<span class="text strong truncate">A long name…</span>
```

## Modifiers

| Class       | Description                                      |
| ----------- | ------------------------------------------------ |
| `.muted`    | `--od-color-text-muted` (AA in both themes)      |
| `.xxsmall`  | `--od-font-size-xxs`                             |
| `.xsmall`   | `--od-font-size-xs`                              |
| `.small`    | `--od-font-size-s`                               |
| `.large`    | `--od-font-size-l`                               |
| `.xlarge`   | `--od-font-size-xl`                              |
| `.xxlarge`  | `--od-font-size-xxl`                             |
| `.medium`   | Medium weight                                    |
| `.strong`   | Semibold                                         |
| `.bold`     | Bold                                             |
| `.display`  | The display face, tightened: titles, key figures |
| `.mono`     | The monospaced face: code, identifiers           |
| `.label`    | A small uppercase instrument label (mono)        |
| `.tight`    | Tight line height (UI text, titles)              |
| `.truncate` | One line, with an ellipsis                       |
| `.center`   | Centered (a line under a form, a caption)        |
