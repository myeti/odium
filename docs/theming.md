# Theming

Odium ships a **dark** (default) and a **light** theme.

The default theme is applied on `:root`. Other themes apply under a
`data-theme` attribute, on `<html>` or on any subtree:

```html
<html data-theme="light"></html>
```

## Options

```scss
@use '@odium-ui/sass' with (
  $themes: (
    dark,
    light,
  ),
  // themes to emit
  $default-theme: dark // theme applied on :root
);
```

Single theme only (no `[data-theme]` rules emitted):

```scss
@use '@odium-ui/sass' with (
  $themes: (light),
  $default-theme: light
);
```

## Preset palettes

Odium ships **seven built-in accent presets**, orthogonal to the `dark` and `light` themes:

| Preset                  | Gradient (`from` → `to`)                         | Brand     |
| ----------------------- | ------------------------------------------------ | --------- |
| **`synth`** _(default)_ | Cyan `#06b6d4` → Violet `#8b5cf6`                | `#7c5cff` |
| **`ember`**             | Dark orange `#ea580c` → Forest green `#15803d`   | `#ea580c` |
| **`cobalt`**            | Royal blue `#2563eb` → Teal `#14b8a6`            | `#2563eb` |
| **`aurora`**            | Emerald `#10b981` → Sky `#0ea5e9`                | `#0d9488` |
| **`flare`**             | Rose `#e11d48` → Amber `#f59e0b`                 | `#e11d48` |
| **`orchid`**            | Indigo `#6366f1` → Fuchsia `#ec4899`             | `#a855f7` |
| **`mono`**              | Monochrome silver `#a3a3a3` → Graphite `#525252` | `#737373` |

Pick a default preset at compile time, and optionally restrict which `[data-preset]` rules are emitted for runtime switching (set `$presets: ()` to emit none):

```scss
@use '@odium-ui/sass' with (
  $preset: ember,
  $presets: (
    synth,
    ember,
    cobalt,
  )
);
```

Switch presets at runtime on `<html>` — or on any subtree — with `data-preset`:

```html
<html data-theme="dark" data-preset="ember"></html>
```

## Brand color

One color sets the accent of every theme, overriding the active `$preset`:

```scss
@use '@odium-ui/sass' with (
  $brand: #0f9d6e
);
```

or at runtime:

```css
:root {
  --od-color-brand: #0f9d6e;
}
```

Each theme derives its `primary` from it with relative colors, at a **fixed
lightness** (0.76 in OKLCH for dark, 0.5 for light) and a capped chroma: the
hue is yours, the contrast stays AA whatever the brand color.
`primary-soft` and the focus ring follow the primary.

## Accent gradient

A two-color gradient marks what matters: the main buttons, the current menu
item, tab and quick-menu markers, progress fills, checked switches and
boxes, selected segments, the featured pricing card, main key figures.

You can pass a custom `$gradient` (and `$brand`) to override `$preset`:

```scss
@use '@odium-ui/sass' with (
  $gradient: (
    from: #06b6d4,
    to: #8b5cf6,
  ),
  $brand: #7c5cff
);
```

or at runtime: `--od-gradient-from`, `--od-gradient-to` (and
`--od-color-brand`) on `:root`. As for the brand, each theme takes the stops
at a fixed lightness — text on the gradient stays AA — and interpolates them
in OKLCH, so the colors between stay vivid. The resulting tokens:
`--od-gradient-accent`, `--od-gradient-soft` (tinted backgrounds).

## Backdrop and glass

Behind the app, two faint auroras of the gradient's colors fade down the
page (`body::before`, fixed). Turn them off with `$backdrop: false`.

Floating layers are glass — translucent surfaces over a blur: the main menu,
dropdowns, popovers, suggestions, tooltips, the command palette. The page
header isn't: transparent at rest, it's covered by the page's own background
and a shadow (`--od-shadow-bar`) once the page scrolls, so nothing shows
through it. Under `prefers-reduced-transparency`, they become opaque. In your
own SCSS: `@include od.glass;` or `@include od.glass(raised);`.

## Customizing colors

Override any color token at runtime, per theme if needed:

```css
:root {
  --od-color-primary: #7c5cff;
}
[data-theme='light'] {
  --od-color-primary: #5b3df5;
}
```

See [tokens.md](./tokens.md) for the full list.

## Following the system

```scss
@use '@odium-ui/sass' with (
  $default-theme: auto
);
```

The page follows `prefers-color-scheme` (dark otherwise); `data-theme` on
`<html>` still forces a theme.

## Density

Everything is sized in `rem`, so the root font size sets the density of the
whole UI. Switch it at runtime on `<html>`:

```html
<html data-density="comfortable">
  <!-- 16px root -->
  <html data-density="compact">
    <!-- 14px root (the default) -->
  </html>
</html>
```

Configure the densities with `@use '@odium-ui/sass' with ($densities: (...))`.

## Accessibility preferences

Handled by the base styles, no configuration needed:

| Preference                       | Effect                                                                                          |
| -------------------------------- | ----------------------------------------------------------------------------------------------- |
| `prefers-reduced-motion: reduce` | Duration tokens become `0ms`; spinners pulse instead of turning                                 |
| `prefers-contrast: more`         | Borders use `border-strong`, muted text uses the text color                                     |
| `forced-colors: active`          | System-colored outlines for states shown with backgrounds (active items, checked boxes, fills…) |
| `prefers-reduced-transparency`   | No blur behind modals; glass surfaces become opaque                                             |
