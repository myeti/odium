# Conventions

## Principles

Every component must be:

- **Accessible** — WCAG 2.2 level AA.
  - Semantic HTML first (`<button>`, `<label>`, `<nav>`…); ARIA only for what
    HTML can't express, following the
    [ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/patterns/)
    pattern for the widget.
  - Fully operable with the keyboard, in a logical focus order, with a visible
    `:focus-visible` style. No keyboard traps.
  - Form controls have an associated label; ids come from the framework's
    `useId()`.
  - Text and meaningful UI meet AA contrast in **both** themes.
  - Information is never conveyed by color alone.
  - Pointer targets are at least `1.5rem` × `1.5rem`.
  - Animations respect `prefers-reduced-motion`.
- **RTL-able** — renders correctly under `dir="rtl"` with no extra code from
  the user.
  - CSS logical properties only for anything horizontal: `margin-inline-*`,
    `padding-inline-*`, `inset-inline-*`, `border-inline-*`,
    `text-align: start | end`. Never `left` / `right`.
  - Directional icons (arrows, chevrons) are mirrored under `:dir(rtl)`.
  - Horizontal keyboard navigation (←/→) follows the reading direction.
- **Responsive** — from mobile to 4K, mobile-first.
- **Themed** — works in both dark and light themes.
- **Modern and compact** — deep blue-black surfaces (dark theme by default),
  one accent gradient used sparingly, glass for floating layers, soft
  shadows, small radii, a 14px root (`1rem` = 14px). Always use the
  [tokens](./tokens.md) and the style mixins (`od.micro-label`, `od.display`,
  `od.glass`, `od.gradient-border`), never raw values.

The rules a linter can check are enforced by `npm run lint`: Stylelint
rejects `px`, physical properties (`left`, `margin-right`, `width`…), raw
colors in components and class names outside the revisited BEM; ESLint
checks TypeScript, Vue and React hooks. `npm run format` (Prettier) formats
everything.

Each component's doc has an **Accessibility** section (keyboard interactions,
roles and ARIA attributes) and is checked in the demo in both themes and both
directions.

## Class naming — revisited BEM

| Part     | Syntax                     | Example            |
| -------- | -------------------------- | ------------------ |
| Block    | `.block`                   | `.menu-entry`      |
| Element  | `.block_element`           | `.menu-entry_icon` |
| Modifier | separate class on the node | `.active`          |

```html
<a class="menu-entry active">
  <span class="menu-entry_icon"></span>
</a>
```

- Names are kebab-case; a single `_` separates block from element.
- Modifiers are short standalone classes (`.active`, `.disabled`, `.small`)
  and are **always scoped** to the block or element in SCSS
  (`.menu-entry.active`, `.menu-entry_icon.active`), never styled globally.
- Elements are flat: `.menu-entry_icon`, not `.menu-entry_link_icon`.
- One component = one block, named after the component: `NavItem` →
  `.nav-item`, `GridItem` → `.grid-item`.
- A block may style other blocks only for a documented context, e.g.
  `.main-menu.retracted .nav-item_text` (kept in the inner block's file).

## CSS custom properties

All variables use the `--od-` prefix.

- **Top-level** tokens: `--od-<group>-<name>` — e.g. `--od-color-primary`,
  `--od-space-m`. See [tokens.md](./tokens.md).
- **Component** variables: `--od-<block>-<property>` — e.g. `--od-panel-bg`.

Components read their variables with a fallback to a top-level token and
never declare them, so they can be overridden on `:root` or on any ancestor:

```scss
.panel {
  background: var(--od-panel-bg, var(--od-color-surface));
}
```

```css
:root {
  --od-panel-bg: #222;
} /* globally */
.sidebar {
  --od-panel-bg: transparent;
} /* in a subtree */
```

Exception: the tone variables `--od-tone` / `--od-tone-on`, set by the tone
modifiers (`.main`, `.danger`…), are declared on the block and registered as
non-inheriting (`@property`), so a tone never leaks into nested components.
Override them on the element itself.

## Tones

Button's styles (`.main`, `.danger`, `.warn`, `.success`, `.invert`) and
appearances (default, `.soft`, `.plain`) are shared: `sass/tools/_tones.scss`
provides `od.tones($default)` and the `od.tone-outline` / `od.tone-soft` /
`od.tone-plain` mixins. Components with colored variants use them — Button,
Panel, Heading, the input controls, Announcement, ProgressBar… — and expose
them as boolean props (`ToneProps`, `toneClasses()` in `utils/tones.ts`).

## Units

`rem` only — spacing, radius, borders, font sizes, breakpoints, component
dimensions. No `px`, so the whole UI scales with the root font size.

## Cascade layer

All Odium CSS is emitted inside `@layer odium` (sub-layers `base` and
`components`). Unlayered user CSS always wins, whatever its specificity, so
overriding a component never requires `!important`.

## File layout

Each component `<name>` (kebab-case) exists in four places:

| Layer | Path                                      |
| ----- | ----------------------------------------- |
| SCSS  | `sass/components/_<name>.scss`            |
| Vue   | `vue/<name>/<Name>.vue` + `index.ts`      |
| React | `react/<name>/<Name>.tsx` + `index.ts`    |
| Docs  | `docs/components/<name>.md`               |
| Demo  | `demo/showcases/<name>/<n>-<example>.vue` |

and is registered in `sass/components/_index.scss`, `vue/index.ts`,
`react/index.ts`, `docs/components/README.md`, and `demo/styleguide.ts`.

`vue/<name>/index.ts` and `react/<name>/index.ts` export the component both
as default and named, so `@odium-ui/vue/<name>` and `@odium-ui/vue` both work.

Child components (e.g. `NavItem`) get their own folder like any other. A demo
showcase can cover a component and its children together; its category and
examples are declared in `demo/styleguide.ts`.

Framework-specific internals shared by several components (e.g. the link
renderer) live in `vue/_internal/` and `react/_internal/`. Folders starting
with `_` are not package entry points.

## Vue / React components

- Bring markup and dynamic behavior (state, events, keyboard, a11y) — never
  styles. They render the markup and class names documented in the component's
  doc; the SCSS is the source of truth for appearance.
- Modifiers are exposed as props (`active` → `<MenuEntry active />`).
- Vue components are registered as `Od<Name>`.
- React components accept and merge `className`, forward other props to the
  root element.
- Slots map to props in React: Vue's default slot → `children`, a named slot
  `header` → a `header` prop (`ReactNode`).
- Routes: a `to` prop. Vue renders a `RouterLink` when vue-router is installed
  (with `active` as active class), React renders `MainMenu`'s `linkAs`
  component; both fall back to a plain `<a href>`.
- Images/icons: a string is an image URL; otherwise a component (Vue) or a
  node (React). Always decorative (`alt=""` / `aria-hidden`).
- User-facing strings (ARIA labels) are props with English defaults.
- Form controls share one contract (value, `schema`, `icon`, `left` / `main` /
  `right` slots, validation, Field wiring) — see [forms.md](./forms.md). They
  are built on `useControl` and the `InputBox` internal.

## Shared helpers

Logic needed by both implementations lives once in `utils/` as plain,
framework-agnostic TypeScript (one file per helper, re-exported from
`utils/index.ts`), imported as `../../utils` from a component.

`utils/` is internal: it is bundled into `dist/vue` and `dist/react` and has no
entry point of its own. Don't use its types in a component's public props;
declare them in the component instead.
