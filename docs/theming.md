# Theming

Odium ships a **dark** (default) and a **light** theme.

The default theme is applied on `:root`. Other themes apply under a
`data-theme` attribute, on `<html>` or on any subtree:

```html
<html data-theme="light"></html>
```

## Options

```scss
@use 'odium/sass' with (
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
@use 'odium/sass' with (
  $themes: (light),
  $default-theme: light
);
```

## Brand color

One color sets the accent of every theme:

```scss
@use 'odium/sass' with (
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
@use 'odium/sass' with (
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

Configure the densities with `@use 'odium/sass' with ($densities: (...))`.

## Accessibility preferences

Handled by the base styles, no configuration needed:

| Preference                       | Effect                                                                                          |
| -------------------------------- | ----------------------------------------------------------------------------------------------- |
| `prefers-reduced-motion: reduce` | Duration tokens become `0ms`; spinners pulse instead of turning                                 |
| `prefers-contrast: more`         | Borders use `border-strong`, muted text uses the text color                                     |
| `forced-colors: active`          | System-colored outlines for states shown with backgrounds (active items, checked boxes, fills…) |
| `prefers-reduced-transparency`   | No backdrop blur behind modals                                                                  |
