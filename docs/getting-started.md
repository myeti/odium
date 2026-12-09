# Getting started

```bash
npm install odium
```

## Styles

Pick **one** way to load the styles.

**SCSS** (configurable at compile time):

```scss
@use 'odium/sass';

// or with options — see theming.md
@use 'odium/sass' with (
  $themes: (dark),
  $default-theme: dark
);
```

**Precompiled CSS** (default config):

```js
import 'odium/css'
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
import { Page, Panel } from 'odium/vue'
// or, per component
import Page from 'odium/vue/page'
```

## React

```tsx
import { Page, Panel } from 'odium/react'
// or, per component
import Page from 'odium/react/page'
```

## Using Odium's mixins in your own SCSS

`odium/sass` emits CSS, so `@use` it once. Anywhere else (e.g. a Vue `<style>`
block), use the output-free tools module:

```scss
@use 'odium/sass/tools' as od;

.my-widget {
  @include od.up(desktop) { ... }
}
```
