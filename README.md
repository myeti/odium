# Odium

UI dashboard library — an SCSS core with Vue and React implementations.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/screenshots/overview-dark.png" />
  <img src=".github/screenshots/overview-light.png" alt="The demo dashboard's overview: a side menu, key figures with sparklines, system metrics and charts." />
</picture>

- **80+ components**: layout shell (with a mobile drawer), forms with
  validation, combobox, tables, charts, dialogs, popovers, a ⌘K command
  palette, toasts, navigation…
- **Self-sufficient**: no CSS of your own needed for layout, spacing or text
  (`.stack`, `.text`, Toolbar, EmptyState…) — the demo has none.
- **Dependency-free**: no runtime dependency beyond Vue or React; charts are
  drawn by Odium (SVG + CSS).
- **Accessible** (WCAG 2.2 AA, keyboard, screen readers, forced colors),
  **RTL-ready** (logical properties only), **responsive** from mobile to large
  screens (breakpoints and container queries).
- **Themed**: dark and light (or following the system), one brand color
  deriving the accent of both themes, runtime density, tokens as CSS
  variables, shared tone modifiers (`main`, `danger`, `soft`, `plain`…) and
  sizes (`small`, also set by a container).
- **Platform-first**: native `<dialog>`, popover API, `@starting-style`,
  registered custom properties, cascade layers — no polyfills, latest browsers.

## Screenshots

| Customers, in the light theme                                                                                                          | A styleguide page, in the dark theme                                                                                                       |
| -------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| ![A table of customers with avatars, status badges, a search and filters toolbar and a pagination.](.github/screenshots/customers.png) | ![The Combobox page of the styleguide: one panel per example, each with its explanation and its code.](.github/screenshots/styleguide.png) |

On phones, the menu becomes a drawer opened from the page header:

<p>
  <img src=".github/screenshots/mobile.png" width="260" alt="The overview on a phone: the menu button, the title and the tools on one row, the page's actions below." />
  &nbsp;
  <img src=".github/screenshots/mobile-menu.png" width="260" alt="The menu open as a drawer over the dimmed page." />
</p>

The demo (`npm run dev`) takes display settings from the URL:
`?theme=light`, `?dir=rtl`, `?density=comfortable`, `?attached=true`.

## Usage

```scss
@use 'odium/sass';
```

```ts
import { Page, Panel, Button } from 'odium/vue' // or 'odium/react'
import Panel from 'odium/vue/panel' // per component
```

Full docs: [docs/](./docs/README.md) — start with
[Principles and design values](./docs/principles.md).

## Repository layout

```
sass/            SCSS core — the source of truth          → odium/sass
  index.scss       entry: emits all CSS (in the `odium` cascade layer)
  _config.scss     compile-time options (themes, densities, breakpoints)
  tools/           mixins & functions, no CSS output     → odium/sass/tools
  tokens/          spacing, radius, typography, motion
  themes/          dark, light palettes (colors, shadows, tints, chart colors)
  base/            :root variables, registered properties, reset, forced colors
  components/      one partial per component
vue/             Vue components                          → odium/vue, odium/vue/<name>
react/           React components ('use client')         → odium/react, odium/react/<name>
utils/           shared framework-agnostic TS (positioning, validation, stores…)
docs/            Markdown documentation (shipped in the package)
demo/            Vue demo app (not published)
  dashboard/       a simulated dashboard (Overview, Customers, Profile) built with Odium
  styleguide.ts    the styleguide: categories, one page per component
  showcases/       <component>/<n>-<example>.vue: one panel per example, shown with its source
build/           Vite configs (library + demo), Vue ↔ React parity test
eslint.config.js, stylelint.config.js, .prettierrc.json   lint and format
```

## Development

```bash
npm install
npm run dev            # demo at http://localhost:5173
npm run build          # dist/css, dist/vue, dist/react
npm run typecheck
npm run lint           # ESLint (TS, Vue, React hooks) + Stylelint (rem only, logical properties, tokens)
npm run format         # Prettier
npm test               # build, then check Vue and React render the same markup
```

## License

[MIT](./LICENSE)
