# Contributing to Odium

Thanks for helping! This guide covers the repository: how it's built, how to
work on it, and how a release goes out. For using the library, see the
[README](./README.md).

## Setup

You need a current Node.js (22 or later) and npm.

```bash
npm install
npm run dev            # the demo, with hot reload, at http://localhost:5173
```

The demo imports the library from its sources, exactly like an app would
import the package — so every change shows up in the demo at once.

## Commands

```bash
npm run dev            # demo: a simulated dashboard and the styleguide
npm run build          # library: dist/css, dist/vue, dist/react
npm run typecheck      # vue-tsc over the library and the demo
npm run lint           # ESLint (TS, Vue, React hooks) + Stylelint
npm run lint:fix       # the same, fixing what can be fixed
npm run format         # Prettier
npm test               # build, then check Vue and React render the same markup
```

`npm publish` runs `prepublishOnly` first — typecheck, lint, the format check
and the tests — and stops if anything fails.

## How it fits together

- **SCSS is the source of truth.** Every component is a Sass partial; the Vue
  and React components only bring markup and behavior, never styles.
- **Vue and React render identical markup.** `build/parity.test.mjs` renders
  each case with both builds on the server and compares the HTML.
- **Shared logic lives in `utils/`**, framework-agnostic: positioning,
  validation, stores, chart geometry, filtering…
- **The demo uses the library only.** `demo/styles.scss` is a single
  `@use 'odium/sass'`: if the demo needs a style, the library is missing
  something.

```
sass/            SCSS core                                → odium/sass
  index.scss       entry: emits all CSS, in the `odium` cascade layer
  _config.scss     compile-time options (themes, brand, densities, breakpoints)
  tools/           mixins and functions, no CSS output    → odium/sass/tools
  tokens/          spacing, radius, typography, motion
  themes/          dark and light palettes, shadows, tints
  base/            :root variables, registered properties, reset, forced colors
  components/      one partial per component
vue/             Vue components                           → odium/vue, odium/vue/<name>
react/           React components ('use client')          → odium/react, odium/react/<name>
utils/           shared TypeScript
docs/            Markdown documentation, shipped in the package
demo/            the demo app (not published)
  dashboard/       a simulated dashboard: Overview, Customers, Profile
  styleguide.ts    the styleguide: categories, one page per component
  showcases/       <component>/<n>-<example>.vue — one panel per example
build/           Vite configs (library and demo), entries, the parity test
```

## Conventions

The full rules are in [docs/conventions.md](./docs/conventions.md) and
[docs/principles.md](./docs/principles.md). The essentials:

- **Class names**: revisited BEM, unprefixed — `.block`, `.block_element`, and
  modifiers as plain classes (`.active`, `.small`). Only custom properties are
  prefixed: `--od-*`.
- **CSS**: `rem` only, logical properties only (`inline` / `block`, never
  `left` / `right`), tokens only — no raw values in components.
- **Accessible and RTL-able**, always: WCAG 2.2 AA in both themes, APG keyboard
  patterns, nothing conveyed by color alone.
- **HTML, not wrappers**: a component exists when it brings structure or
  behavior. A native element that only needs a look gets styles, not a
  component.
- **Code style**: no semicolons, single quotes, 120 columns — Prettier decides.

The linters enforce what they can: Stylelint rejects `px`, physical
properties, raw colors in components and class names outside the pattern.

## Adding a component

1. **Styles** — `sass/components/_<name>.scss`, with a header comment listing
   its custom properties; add it to `sass/components/_index.scss`.
2. **Vue** — `vue/<name>/<Name>.vue` (`defineOptions({ name: 'Od<Name>' })`)
   and `vue/<name>/index.ts`; export it from `vue/index.ts`.
3. **React** — `react/<name>/<Name>.tsx` and `react/<name>/index.ts`; export it
   from `react/index.ts`.
4. **Parity** — a case in `build/parity.test.mjs` rendering both.
5. **Docs** — `docs/components/<name>.md` (usage in Vue, React and HTML,
   elements, modifiers, props, accessibility, custom properties), listed in
   `docs/components/README.md`.
6. **Styleguide** — an entry in `demo/styleguide.ts` and its examples in
   `demo/showcases/<name>/`, one file per example (`1-basic.vue`,
   `2-sizes.vue`…), each exporting a `meta` with a title and a description.
7. **Changelog** — a line under _Unreleased_ in [CHANGELOG.md](./CHANGELOG.md).

Then run `npm run lint`, `npm run typecheck` and `npm test`.

## Trying the package locally

Before a release, install the package in a real app, as users will: a
local registry ([Verdaccio](https://verdaccio.org/)) catches what the repo's
own tests can't — missing files, broken type paths, exports.

```bash
docker run -d --name odium-verdaccio -p 4873:4873 verdaccio/verdaccio:6
npm adduser --registry http://localhost:4873       # any test user
npm publish --registry http://localhost:4873       # runs every check first
```

Then, in a fresh Vite app (Vue or React):
`npm install odium --registry http://localhost:4873`, use the styles (SCSS
with options, or `odium/css`) and a few components, and run its type check
and build. To publish the same version again: `npm unpublish odium@<version>
--force --registry http://localhost:4873`. Remove the container with
`docker rm -f odium-verdaccio`.

## Releasing

Odium follows [Semantic Versioning](https://semver.org/) (before 1.0.0, a
minor version may break the API) and keeps a
[changelog](./CHANGELOG.md) in the [Keep a Changelog](https://keepachangelog.com/)
format.

1. Move the _Unreleased_ entries of `CHANGELOG.md` under the new version and
   its date, and update the compare links at the bottom.
2. Bump the version: `npm version <patch|minor|major> --no-git-tag-version`.
3. Commit (`Release x.y.z`), tag (`git tag -a vx.y.z -m "Odium x.y.z"`) and
   push with the tag (`git push --follow-tags`).
4. Publish: `npm publish` (log in first with `npm login`).
