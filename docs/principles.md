# Principles and design values

What Odium is for, the rules it follows, and the visual language behind its
tokens. The demo's **Foundations** page shows the same values live, in the
current theme, density and direction.

## Goals

- **Dashboards, nothing else.** Dense, data-heavy screens used all day: menus,
  tables, forms, charts, feedback. Not marketing pages.
- **Self-sufficient.** An app built with Odium needs no CSS of its own for
  layout, spacing or typography. The demo is the proof: it has no stylesheet
  besides `@use '@odium-ui/sass'`.
- **One look, three ways to use it.** SCSS is the source of truth; Vue and
  React render the **same markup** (checked by a test), and plain HTML with
  the classes works for everything that needs no script.

## Rules

| Rule               | What it means                                                                                                                                                                                                 |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Accessible         | WCAG 2.2 AA in both themes: semantic HTML first, ARIA patterns from the APG, full keyboard use, visible focus, never color alone, 1.5rem targets, reduced motion respected.                                   |
| RTL-able           | Logical properties only (`inline` / `block`), never `left` / `right`; directional icons mirror; ←/→ follow the reading direction.                                                                             |
| Responsive         | Mobile first, three breakpoints (`mobile`, `tablet` 48rem, `desktop` 64rem), and container queries so a component adapts to its box, not only to the screen.                                                  |
| Platform first     | Native elements and APIs before script: `<dialog>`, `popover`, `<details>`, form validation, CSS anchor positioning, `@starting-style`, registered properties, cascade layers. No polyfills: latest browsers. |
| HTML, not wrappers | A component exists when it brings structure or behavior. A native element that only needs a look gets styles, not a component: `<code>`, `<form class="form">`, `.text`, `.stack`.                            |
| Tokens only        | Every value is a custom property (`--od-*`): spacing, radius, colors, shadows, type, motion. No raw values in components.                                                                                     |
| `rem` only         | Everything scales with the root font size (the density), so the whole UI zooms as one.                                                                                                                        |
| Overridable        | All CSS lives in the `odium` cascade layer: any unlayered CSS of the app wins, whatever its specificity.                                                                                                      |
| Plain class names  | Revisited BEM — `.block_element` and separate modifiers (`.active`, `.small`) — without a prefix. Only custom properties are prefixed (`--od-`).                                                              |
| Dependency-free    | No runtime dependency beyond Vue or React; charts are drawn by Odium. Dependencies are kept on their latest versions.                                                                                         |

See [Conventions](./conventions.md) for the details of naming, files and
components.

## Design values

### Character

**Mission control**: professional first, with a touch of sci-fi. Deep
blue-black space by default (cool whites in the light theme), content on
machined surfaces — a lit top edge, soft shadows — and glass where layers
float: the menu, popups. **One luminous gradient** marks what
matters (the main action, the current item, progress), status colors only for
status. Behind the app, two faint auroras of the gradient. Corners are small; spacing is tight but regular.

Restraint keeps it professional: the gradient never fills large areas, glass
never hides text, and every effect has a plain fallback (reduced
transparency, forced colors, reduced motion).

### Density

The root font size is **14px** (`compact`, the default) or 16px
(`comfortable`); every size is in `rem`. Text is `1rem`, controls are
`2.5rem` high (`2rem` when small).

### Spacing

A short scale, about doubling: `xxs` 0.125 · `xs` 0.25 · `s` 0.5 · `m` 1 ·
`l` 1.5 · `xl` 2 · `xxl` 3 (rem). `s` separates items in a row, `m` blocks in
a column and paddings, `l` panels and page padding, `xl`–`xxl` sections.

### Radius

Small: `s` 0.25rem (tags, inner buttons), `m` 0.375rem (controls, buttons,
menus), `l` 0.5rem (panels, dialogs, popovers), `full` (pills, avatars).

### Elevation

Three shadows, darker in the dark theme: `s` (cards at rest), `m` (panels,
the main menu), `l` (popovers, dropdowns, dialogs, toasts). `s-center` is `s`
without offset, for selected items.

### Color

| Role     | Tokens                                                      | Use                                                                                                                |
| -------- | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Surfaces | `bg`, `surface`, `surface-raised`, `surface-hover`, `field` | The page, panels, popups, hovered rows, control backgrounds                                                        |
| Lines    | `border`, `border-strong`                                   | Separators and outlines; control borders                                                                           |
| Text     | `text`, `text-muted`                                        | Content; secondary text (still AA)                                                                                 |
| Accent   | `primary`, `primary-soft`, `focus`                          | Links, current items, main buttons; derived from **one brand color**                                               |
| Status   | `success`, `warning`, `danger`, `danger-soft`               | States only, always with an icon or a label                                                                        |
| Data     | `chart-1` … `chart-6`                                       | Categorical series — cyan, violet, lime, magenta, amber, azure — validated for color-vision deficiencies, in order |

Seven built-in **presets** (`$preset`, or `data-preset` at runtime — `synth`,
`ember`, `cobalt`, `aurora`, `flare`, `orchid`, `mono`) pair a **brand color**
(`$brand`, or `--od-color-brand`) and an **accent gradient** (`$gradient`, or
`--od-gradient-from` / `--od-gradient-to`) — each derived at a fixed OKLCH
lightness, so any hue keeps every pairing AA. See [Theming](./theming.md).

Tones reuse these colors everywhere the same way: a style (`main`, `danger`,
`warn`, `success`, `invert`) and an appearance (default, `soft`, `plain`).

### Typography

Three faces, each with a job:

- **Geist** for text: neutral and precise.
- **Space Grotesk** for titles and key figures: engineered, a little
  futuristic, tightened (`-0.02em`).
- **Geist Mono** for code and for instrument labels — menu groups, table
  headers, KPI labels: small, uppercase, opened up (`0.08em`).

Sizes `xxs` 0.7 · `xs` 0.8 · `s` 0.9 · `m` 1 · `l` 1.15 · `xl` 1.4 · `xxl`
1.75 (rem); weights regular, medium (buttons, labels), semibold (titles); line
heights 1.5 for text, 1.25 for UI; figures tabular. Odium doesn't load font
files: the app loads the three faces, or system fallbacks apply.

### Motion

Short and functional: `fast` 120ms (hover, color), `base` 200ms (opening,
sliding), one easing (`cubic-bezier(0.2, 0, 0, 1)`). Under reduced motion,
every duration becomes 0.

All values: [Tokens](./tokens.md).
