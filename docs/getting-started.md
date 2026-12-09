# Getting started

```bash
npm install @odium-ui/vue      # Vue 3.5+
npm install @odium-ui/react    # React 19+
```

Each brings `@odium-ui/sass`, the styles, as a peer dependency (npm installs it
for you). For the styles alone — plain HTML, another framework — install
`@odium-ui/sass` by itself.

| Package           | What's in it                                                                                            |
| ----------------- | ------------------------------------------------------------------------------------------------------- |
| `@odium-ui/sass`  | The SCSS sources (`@odium-ui/sass`, `@odium-ui/sass/tools`) and the compiled CSS (`@odium-ui/sass/css`) |
| `@odium-ui/vue`   | The Vue components: `@odium-ui/vue`, or one at a time with `@odium-ui/vue/<name>`                       |
| `@odium-ui/react` | The React components: `@odium-ui/react`, or `@odium-ui/react/<name>`                                    |

## Styles

Pick **one** way to load the styles.

**SCSS** (configurable at compile time):

```scss
@use '@odium-ui/sass';

// or with options — see theming.md
@use '@odium-ui/sass' with (
  $themes: (dark),
  $default-theme: dark
);
```

**Precompiled CSS** (default config):

```js
import '@odium-ui/sass/css'
```

All Odium CSS lives in the `odium` cascade layer: your own (unlayered) CSS
overrides it regardless of specificity.

The Vue and React components bring the markup and the dynamic behavior; they
never import styles themselves, so load them once at your app's entry point.

## Fonts

Odium is designed with three faces — Geist (text), Space Grotesk (titles,
key figures) and Geist Mono (code, labels) — but doesn't load font files:
load them as you prefer, or system fallbacks apply.

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  rel="stylesheet"
  href="https://fonts.googleapis.com/css2?family=Geist:wght@400..700&family=Geist+Mono:wght@400..600&family=Space+Grotesk:wght@500..700&display=swap"
/>
```

Or self-host them (e.g. `@fontsource-variable/geist`,
`@fontsource-variable/geist-mono`, `@fontsource-variable/space-grotesk`).

## Vue

```ts
import { Page, Panel } from '@odium-ui/vue'
// or, per component
import Page from '@odium-ui/vue/page'
```

## React

```tsx
import { Page, Panel } from '@odium-ui/react'
// or, per component
import Page from '@odium-ui/react/page'
```

## Using Odium's mixins in your own SCSS

`@odium-ui/sass` emits CSS, so `@use` it once. Anywhere else (e.g. a Vue `<style>`
block), use the output-free tools module:

```scss
@use '@odium-ui/sass/tools' as od;

.my-widget {
  @include od.up(desktop) { ... }
}
```
