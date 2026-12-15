# @odium-ui/sass

The styles of [Odium](https://github.com/myeti/odium-ui), a dark-first UI library for data-heavy apps: the
SCSS core, configurable at compile time, and the precompiled CSS. Use it alone
with plain HTML, or with the components of
[`@odium-ui/vue`](https://www.npmjs.com/package/@odium-ui/vue) or
[`@odium-ui/react`](https://www.npmjs.com/package/@odium-ui/react).

```bash
npm install @odium-ui/sass
```

Load it once, at your app's entry point — the SCSS:

```scss
@use '@odium-ui/sass';

// or with options: Ember, dark orange to forest green (Nebula, cyan to
// violet, by default)
@use '@odium-ui/sass' with (
  $gradient: (
    from: #ea580c,
    to: #15803d,
  ),
  $default-theme: auto
);
```

or the compiled CSS (default options):

```ts
import '@odium-ui/sass/css'
```

The mixins and functions (breakpoints, tones, focus ring, glass…) are in
`@odium-ui/sass/tools`, for your own styles: `@use '@odium-ui/sass/tools' as od;`.

- [Getting started](https://github.com/myeti/odium-ui/blob/main/docs/getting-started.md) — install, styles, fonts
- [Theming](https://github.com/myeti/odium-ui/blob/main/docs/theming.md) and [tokens](https://github.com/myeti/odium-ui/blob/main/docs/tokens.md)
- [Every component](https://github.com/myeti/odium-ui/blob/main/docs/components/README.md), with its HTML

[MIT](https://github.com/myeti/odium-ui/blob/main/LICENSE) © Magalon
