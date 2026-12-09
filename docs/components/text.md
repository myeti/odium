# Text

CSS only — no component: `.text` on any element (`<p>`, `<span>`, `<div>`)
removes its margin, and modifiers style secondary text.

```html
<p class="text muted">Updated 2 minutes ago</p>
<p class="text muted xsmall">ada@example.com</p>
<span class="text strong truncate">A long name…</span>
```

## Modifiers

| Class       | Description                                 |
| ----------- | ------------------------------------------- |
| `.muted`    | `--od-color-text-muted` (AA in both themes) |
| `.small`    | `--od-font-size-s`                          |
| `.xsmall`   | `--od-font-size-xs`                         |
| `.strong`   | Semibold                                    |
| `.truncate` | One line, with an ellipsis                  |
