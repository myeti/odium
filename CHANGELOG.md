# Changelog

All notable changes to Odium are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project
follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html) — before
1.0.0, a minor version may break the API.

## [Unreleased]

## [0.6.2] — 2026-12-15

Light-mode pill border fix, Vue template fallthrough fix, relative demo logos,
and automated npm Trusted Publishing releases.

### Added

- **CI**: added `.github/workflows/release.yml` to verify, publish all three
  packages via npm Trusted Publishing (OIDC with provenance), and create a
  GitHub Release from `CHANGELOG.md` whenever a `v*` tag is pushed.

### Fixed

- **ToggleInput & Tabs**: removed `--od-shadow-edge` from the active pill
  `box-shadow` so the top 1px border is no longer masked in the light theme.
- **Vue**: moved root-level template comments out of `<template>` in `Button`,
  `ActionCard`, `DropdownItem` and `List` so fallthrough attributes (`@click`,
  `class`, `aria-*`) are not dropped when compiling with `comments: true`.
- **Demo**: changed root-relative `/favicon.svg` brand logos to `./favicon.svg`
  so icons load under subpath deployments such as GitHub Pages.

## [0.6.1] — 2026-12-15

Repository URLs, GitHub Pages demo deployment, and minor build fixes.

### Changed

- **Packages & docs**: updated repository URLs to `myeti/odium-ui` and set
  `homepage` to `https://myeti.github.io/odium-ui/`.
- **Demo**: configured relative Vite `base` (`./`), added `build:demo`, and
  added a GitHub Actions workflow to deploy the demo to GitHub Pages.

### Fixed

- **Sass**: quoted `'orchid'` in preset maps to silence Sass's named-color
  interpolation warning.
- **Demo**: added the missing `<script setup>` block in
  `demo/showcases/divider/1-rule.vue` so the production Vite build succeeds.

## [0.6.0] — 2026-12-14

Chat, built-in accent presets, authentication reworked into building blocks, and
a library-wide quality pass.

### Added

- **Presets**: seven built-in accent presets — `synth` (default), `ember`,
  `cobalt`, `aurora`, `flare`, `orchid` and `mono` — selectable at compile time
  (`$preset`, `$presets`) and at runtime via `data-preset="<name>"` on `<html>`
  or any nested subtree, orthogonal to `data-theme="dark|light"`. Explicit
  `$brand` and `$gradient` overrides still take precedence.
- **Chat**: `Chat`, a conversation window — header, a log that follows the
  newest message, the composer — embedded (`height`, `fill`) or floating at
  the corner of the screen (`pip`, opened by a `.chat-launcher` button);
  `ChatMessage` (theirs or yours, in runs, with a status, or typing);
  `ChatComposer` (a growing field, your tools, Enter to send). `feed` lays a
  conversation between many out as in Slack or Teams: rows on the same side,
  each with its author, no bubbles.
- **GridItem**: spans by the width of the grid's container —
  `span-cols-medium` (48rem), `span-cols-large` (64rem) — and a span of 0
  hides an item: panes that adapt to the room beside the MainMenu, not only
  to the screen.
- **Panel**: `fit`, a body without padding — a List, a Table or a Chat reaches
  the panel's edges.
- **Text**: modifiers for the whole type scale (`.xxsmall` to `.xxlarge`),
  weights (`.medium`, `.bold`), faces (`.display`, `.mono`, `.label`),
  `.tight` and `.center`.
- **Heading**: `flush`, no room of its own around it.
- **Divider**: a CSS element — `<hr class="divider">`, or a text between two
  rules, `<p class="divider">or</p>`.
- **Types**: `@odium-ui/vue` and `@odium-ui/react` now export their component
  prop types and shared utility types.
- **Testing & CI**: unit tests for `utils/` and Sass presets, 85/85 Vue ↔ React
  parity tests with ARIA checks, and a GitHub Actions CI workflow.
- The demo, now titled **Odium UI**, has a **Setup** page: what the library is,
  then install, styles, fonts, a first page in Vue, React or HTML, theming;
  a **Team chat** page (channels, direct messages, and an assistant that
  answers), an **Emails** page (a webmail: three panes on large screens, the
  list with the folders or the message below), and a live **Color → Presets**
  showcase. It has no CSS of its own at all: no stylesheet, no inline style
  but the library's documented custom properties.
- Styleguide: every example's code in **Vue, React and HTML / CSS**, showing
  only its implementation — no metadata, no demo controls or notes.

### Changed

- **AuthBox** is now only the frame of a step — brand, title, subtitle —
  around your content: a native form, Fields, Buttons, a Divider, an
  Announcement. Its `error`, `notice`, `icon` and `footer` are gone: put an
  Announcement or a line of text in the content instead. The styleguide
  builds sign in, magic link, sign up and the other steps with it.
- **Panel**: a little room between the header and the body.
- **NotificationGroup**: the day label has no background at rest; it covers
  the items only once the list scrolls (like the Table's sticky header).
- **NavGroup**: in a retracted MainMenu, the first group shows its rule too,
  like the others.
- **Page**: the `paper` column is wider (52rem, was 46rem), and its header
  stays full width, as on every page.
- **ColumnChart**: columns are capsules, both ends fully round; a stack is one
  capsule, its segments touching (no more gaps). No line along the plot's
  bottom edge. The dark theme's glow now takes each column's series color.
- **Visual polish**: calmer active states on `Tabs` and `ToggleInput`, refined
  `CodeBlock`, `Table`, `Panel`, `MainMenu`, `MetricCard`, `DonutChart`,
  `Loader`, `Field` and `Stack` spacing, and registered `@property`
  declarations for smooth custom-property transitions.
- **Packages**: widened peer dependency ranges (`vue` `^3.5.0`, `vue-router`
  `^4.0.0 || ^5.0.0`, `react` `^19.0.0`) and cleaned the full `dist/` directory
  before Vue and React builds.
- **Demo**: settings modal and command palette now switch across all seven
  built-in presets (migrating `?accent=nebula` to `synth`).

### Removed

- **LoginBox**, **RegisterBox** and **MagicLinkBox**: build these steps with
  AuthBox and the form controls (see the AuthBox examples).

### Fixed

- **Sass**: fixed `PricingCard` featured gradient border, light-theme `calc()`
  token resolution, WCAG AA contrast and `forced-colors` rules, and layout edge
  cases across `MainMenu`, `Tabs`, `Table`, `Panel`, `DonutChart`,
  `AvatarGroup`, `ListItem`, `EmptyState`, `Divider` and `ColorInput`.
- **Vue**: fixed `useControl` focus and keyboard handling, group validation
  (`Checkboxes`, `Radioboxes`, `ToggleInput`), `NavItem` active/sub-item
  behavior, and edge cases in `Popover`, `Tooltip`, `Tabs` and `Combobox`.
- **React**: fixed `Popover` double-mount under StrictMode, prop overwrites,
  ref forwarding, hook stability and Vue ↔ React markup parity.
- **Utils**: fixed chart geometry, floating anchor viewport clamping and store
  subscription leaks.
- **Grid**: a filled Grid stretched every stacked row to the tallest on
  phones; its rows share the height from `tablet` up only.
- **Table**: a sticky header had a background whenever its rows fit (nothing
  to scroll); it's now transparent until the table scrolls.
- **MainMenu**: nav items in the footer (Settings, Sign out…) are centered in
  the retracted rail, like the body's.
- **Page**: in the `paper` layout, an aside (a QuickMenu) is never squeezed
  when the margin is narrow: the column gives way.

## [0.5.0] — 2026-12-10

Calmer backgrounds.

### Changed

- **Page**: the sticky header is no longer glass. Transparent at rest, it gets
  an opaque cover — the page's own background — and a shadow below once the
  page scrolls: the content disappears into it, nothing shows through. A new
  `--od-shadow-bar` token draws that shadow.
- **Table**: the header has no background of its own — it sits on the
  panel's. A sticky header covers the rows scrolled under it only once the
  table is scrolled (where scroll-driven animations exist).

### Removed

- The grid behind the app (and its `--od-gradient-grid` token): only the
  auroras remain.

## [0.4.0] — 2026-12-10

Signing in, before the app.

### Added

- **Authentication**: `LoginBox` (email and password, "Remember me",
  "Forgot password?"), `RegisterBox` (an email — plus a name, a password, a
  required consent — then "Check your inbox"), `MagicLinkBox` (a sign-in
  link, with an optional one-time code) and `AuthBox`, their frame, for other
  steps. The app drives every state: `loading`, `error`, `notice`, field
  `errors`, `sent`; resending waits for a countdown; the focus follows each
  step. Every text is replaceable (`labels`).
- **Page**: the `auth` layout — the content centered in the viewport, before
  the app.
- The demo signs in: sign-in, sign-up and magic-link pages on a simulated
  server, with every answer it can give.

## [0.3.0] — 2026-12-09

Odium is now published as three scoped packages — the first release on npm.

### Changed

- **Packages**: `odium` becomes `@odium-ui/sass` (the SCSS core and the compiled
  CSS), `@odium-ui/vue` and `@odium-ui/react` (the components). The framework
  packages bring `@odium-ui/sass` as a peer dependency. Imports move:
  `odium/sass` → `@odium-ui/sass`, `odium/sass/tools` → `@odium-ui/sass/tools`,
  `odium/css` → `@odium-ui/sass/css`, `odium/vue` → `@odium-ui/vue`,
  `odium/react` → `@odium-ui/react`.
- The docs are no longer shipped in the packages: they live in the repository.

## [0.2.0] — 2026-12-09

A new look — "mission control" — page layouts, and fixes found by installing
the package in real apps.

### Changed

- **New look, "mission control"**: deep blue-black dark theme and cool
  light theme; Geist for text, Space Grotesk for titles and key figures,
  Geist Mono for small uppercase labels (menu groups, table headers, KPI
  labels).
- **Accent gradient** (`$gradient`, `--od-gradient-from` / `-to`), with the
  Nebula (cyan to violet, default) and Ember (dark orange to forest green)
  presets, AA by construction and interpolated in OKLCH: main plain
  buttons, badges and tags, the active nav item (with a rail), tab and
  quick-menu markers, progress and slider fills, checked switches and boxes,
  selected segments, avatars, empty states, the featured pricing card, main
  key figures.
- **Glass** for floating layers (main menu, page header, dropdowns,
  popovers, suggestions, tooltips, command palette), opaque under reduced
  transparency.
- **Details**: a lit top edge on panels, the menu, modals and toasts; a glow
  on the main button and the featured card; status dots that glow; a
  gradient border on hovered action cards; accent text selection; thin
  themed scrollbars.
- **Chart palette**: cyan, violet, lime, magenta, amber, azure — neon on
  the dark theme, deeper on the light one — validated again for each
  theme's surface (all >= 3:1, neighbors ΔE >= 14 for color-blind readers);
  lines and points glow faintly in the dark theme (`--od-chart-glow`).
- **Neon**: toned panels and cards (`main`, `danger`, `warn`, `success`)
  are lit from below by their tone, with a neon border and a halo; every
  panel and card has a faint surface light (`--od-gradient-surface`); lit
  elements glow — outline and plain badges, progress, slider and metric
  fills, chart columns, the active nav rail, tab and quick-menu markers,
  checked switches, the main button and main key figures. Halos only in the
  dark theme (`--od-neon-radius`, `0` in the light one).
- Default brand color: `#7c5cff`.

### Added

- Page layouts (`layout`): `paper`, a centered reading column
  (`--od-page-paper-width`), and `screen`, the page as the viewport — it
  never scrolls, its content fills it and scrolls inside (from `tablet` up).
- Helpers for screen pages: `fill` on Grid (rows share the height), Panel
  (its body becomes a column), Table (scrolls inside, header sticky) and
  `.stack.fill`; `scroll` on Panel (the body scrolls, header and footer
  stay).
- Panel: `framed`, corner brackets like a display's frame (`--od-panel-frame`).
- A backdrop behind the app: auroras of the gradient and an engineering grid
  (`$backdrop`, on by default).
- Tokens: `--od-font-display`, `--od-letter-spacing-{tight,label}`,
  `--od-color-{glass,glass-raised,gradient-from,gradient-to}`,
  `--od-gradient-{accent,soft,backdrop,grid}`,
  `--od-shadow-{edge,highlight,glow}`.
- Tools: `od.micro-label`, `od.display`, `od.glass`, `od.gradient-border`,
  `od.surface`, `od.neon-surface`, `od.neon()`.
- Demo: an Accent setting (Nebula / Ember, also `?accent=`).
- README screenshots (dashboard in both themes, a table, a styleguide page,
  the phone layout and drawer).
- Package: `repository`, `homepage` and `bugs` links; the changelog is
  shipped in the package.
- README rewritten for the library's users; working on the repository moved
  to `CONTRIBUTING.md`.
- Demo: display settings from the URL (`?theme=`, `?dir=`, `?density=`,
  `?attached=`).

### Fixed

- Package: the type declarations of the shared utils weren't shipped, so the
  components' types didn't resolve in apps (`dist/utils` now mirrors the
  sources); `odium/css` has a declaration, for TypeScript's checked
  side-effect imports.
- Screen pages: only `fill` children take the extra height (a Panel keeps
  its own height instead of the body's).
- Badge: the default and `plain` appearances drew a border in the text
  color; only `outline` has one.

## [0.1.0] — 2026-12-09

First version: an SCSS core with Vue 3 and React 19 implementations rendering
the same markup.

### Added

- **SCSS core** (`odium/sass`, `odium/sass/tools`, `odium/css`): tokens as
  `--od-*` custom properties, dark and light themes (or following the
  system), one brand color deriving the accent of both themes, runtime
  density, three breakpoints and container queries, everything in the
  `odium` cascade layer.
- **Tools**: tones (`main`, `danger`, `warn`, `success`, `invert` × default,
  `soft`, `plain`), shared control sizes (`small`, also set by a container),
  breakpoint, accessibility and truncation mixins.
- **Layout**: MainMenu (floating or attached, retractable, an off-canvas
  drawer on phones), Brand, Nav, NavGroup, NavItem (with sub-items),
  UserCard, Page (header, aside, footer), PageHeader, Heading, Grid,
  GridItem, Panel, Disclosure, DisclosureGroup, StatCard, MetricCard,
  MediaCard, ProfileCard, ActionCard, PricingCard.
- **Navigation**: Tabs, Breadcrumb, Dropdown, Pagination, QuickMenu,
  CommandPalette.
- **Actions**: Button, Toolbar.
- **Elements**: Avatar, AvatarGroup, Badge, Tag, CodeBlock, Quote; CSS-only
  `<code>`, `.text` and `.stack`.
- **Form**: native `<form>` validation (Standard Schema, e.g. zod), Field,
  StringInput, SecretInput, TextInput, NumberInput, SliderInput, RangeInput,
  DateInput, SelectInput, Combobox, Suggestions, TagsInput, CheckboxInput,
  SwitchInput, Checkboxes, Radioboxes, ToggleInput, ColorInput, FileInput,
  FileDropInput.
- **Feedback**: Toast, Announcement, EmptyState, NotificationList, Tooltip,
  Loader, ProgressBar, ProgressCircle.
- **Dialogs**: Modal, Confirm, AlertDialog, Popover.
- **Data**: Table (sorting, selection, sticky header, loading), List,
  DescriptionList.
- **Charts**, dependency-free: ColumnChart, LineChart, PieChart, DonutChart.
- **Accessibility**: WCAG 2.2 AA in both themes, APG keyboard patterns,
  RTL with logical properties only, forced colors, reduced motion and
  transparency.
- **Docs**: principles and design values, conventions, theming, tokens,
  responsive, forms, one page per component.
- **Demo**: a simulated dashboard and a styleguide with one page per
  component, built with Odium only.
- **Tooling**: Vue ↔ React markup parity test, ESLint, Stylelint (rem only,
  logical properties, tokens), Prettier.

[Unreleased]: https://github.com/myeti/odium-ui/compare/v0.6.2...HEAD
[0.6.2]: https://github.com/myeti/odium-ui/compare/v0.6.1...v0.6.2
[0.6.1]: https://github.com/myeti/odium-ui/compare/v0.6.0...v0.6.1
[0.6.0]: https://github.com/myeti/odium-ui/compare/v0.5.0...v0.6.0
[0.5.0]: https://github.com/myeti/odium-ui/compare/v0.4.0...v0.5.0
[0.4.0]: https://github.com/myeti/odium-ui/compare/v0.3.0...v0.4.0
[0.3.0]: https://github.com/myeti/odium-ui/compare/v0.2.0...v0.3.0
[0.2.0]: https://github.com/myeti/odium-ui/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/myeti/odium-ui/releases/tag/v0.1.0
