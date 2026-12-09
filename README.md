# Odium

**Dashboards that look finished on day one.** A dark-first UI library for
data-heavy apps — an SCSS core with matching Vue and React components.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/screenshots/overview-dark.png" />
  <img src=".github/screenshots/overview-light.png" alt="The demo dashboard's overview: a side menu, key figures with sparklines, system metrics and charts." />
</picture>

## Why Odium

- **80+ components, one look.** App shell, navigation, forms with validation,
  tables, charts, dialogs, toasts, a ⌘K command palette, sign-in and sign-up — designed together,
  so they fit together.
- **Vue or React, same result.** Both render the exact same markup (a test
  checks it), so the styles, the docs and your CSS work everywhere.
- **No CSS to write.** Layout, spacing and text come with the library
  (`.stack`, `.text`, Toolbar, EmptyState…). The demo has no stylesheet of its
  own.
- **Zero runtime dependencies.** Just Vue or React. Charts are drawn by Odium,
  in SVG and CSS.
- **Accessible by default.** WCAG 2.2 AA in both themes, full keyboard
  support, screen readers, forced colors, reduced motion.
- **Ready for every reader.** Right-to-left layouts with no extra code, from
  phones (the menu becomes a drawer) to wide screens.
- **Mission-control looks.** Space Grotesk titles, Geist text, Geist Mono
  instrument labels, glass layers, a faint aurora and grid behind the app —
  polished, never flashy, with plain fallbacks for reduced transparency and
  forced colors.
- **Built on the platform.** Native `<dialog>`, popover, form validation, CSS
  anchor positioning, container queries, cascade layers. No polyfills.

## Install

```bash
npm install @odium-ui/vue      # Vue 3.5+
npm install @odium-ui/react    # React 19+
```

Each brings `@odium-ui/sass`, the styles, as a peer dependency (npm installs it
for you). For the styles alone — plain HTML, another framework — install
`@odium-ui/sass` by itself.

Load the styles once, at your app's entry point — either the SCSS (configurable)
or the precompiled CSS — and the fonts (Geist, Space Grotesk, Geist Mono: see
[Getting started](./docs/getting-started.md#fonts)):

```scss
@use '@odium-ui/sass';
```

```ts
import '@odium-ui/sass/css'
```

## Use it

**Vue**

```vue
<script setup lang="ts">
import { Button, Panel, StatCard } from '@odium-ui/vue'
</script>

<template>
  <Panel title="This month" subtitle="Compared with October">
    <StatCard label="Revenue" value="€184,210" :delta="12.4" caption="vs last month" />
    <template #footer>
      <Button main plain small>Open report</Button>
    </template>
  </Panel>
</template>
```

**React**

```tsx
import { Button, Panel, StatCard } from '@odium-ui/react'

export function ThisMonth() {
  return (
    <Panel
      title="This month"
      subtitle="Compared with October"
      footer={
        <Button main plain small>
          Open report
        </Button>
      }
    >
      <StatCard label="Revenue" value="€184,210" delta={12.4} caption="vs last month" />
    </Panel>
  )
}
```

**Plain HTML** works too, for everything that needs no script: the classes are
the API (`.panel`, `.button.main.plain`…).

Import everything from `@odium-ui/vue` / `@odium-ui/react`, or one component at a time
from `@odium-ui/vue/<name>` / `@odium-ui/react/<name>`. React components are marked
`'use client'`, ready for server components.

## Make it yours

```scss
// Ember: dark orange to forest green (Nebula, cyan to violet, by default)
@use '@odium-ui/sass' with (
  $gradient: (
    from: #ea580c,
    to: #15803d,
  ),
  $brand: #ea580c,
  $default-theme: auto
);
```

- **One accent gradient** on what matters — the main action, the current
  item, progress. Nebula, Ember or yours: each theme takes its stops at a
  fixed lightness, so text on it stays AA. Also settable at runtime with
  `--od-gradient-from` / `--od-gradient-to`.
- **One brand color** for the primary (links, focus), derived the same way
  (`--od-color-brand`).
- **Dark, light or auto**, switched with `data-theme` on any element.
- **Density**: compact (14px) or comfortable (16px), with `data-density`.
  Everything is in `rem`, so the whole UI scales as one.
- **Tokens** for everything — spacing, radius, colors, gradients, shadows,
  type, motion — as `--od-*` custom properties.
- **Your CSS always wins**: Odium lives in the `odium` cascade layer, so any of
  your rules overrides it, whatever its specificity.

## A closer look

| Data tables, in the light theme                                                                                                        | A styleguide page, in the dark theme                                                                                                       |
| -------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| ![A table of customers with avatars, status badges, a search and filters toolbar and a pagination.](.github/screenshots/customers.png) | ![The Combobox page of the styleguide: one panel per example, each with its explanation and its code.](.github/screenshots/styleguide.png) |

On phones, the menu turns into a drawer and the header reorganizes itself:

<p>
  <img src=".github/screenshots/mobile.png" width="260" alt="The overview on a phone: the menu button, the title and the tools on one row, the page's actions below." />
  &nbsp;
  <img src=".github/screenshots/mobile-menu.png" width="260" alt="The menu open as a drawer over the dimmed page." />
</p>

## What's inside

| Category   | Components                                                                                                                               |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Layout     | MainMenu, Nav, PageHeader, Page, Heading, Grid, Panel, Disclosure, StatCard, MetricCard, MediaCard, ProfileCard, ActionCard, PricingCard |
| Navigation | Tabs, Breadcrumb, Dropdown, Pagination, QuickMenu, CommandPalette                                                                        |
| Actions    | Button, Toolbar                                                                                                                          |
| Elements   | Avatar, AvatarGroup, Badge, Tag, CodeBlock, Quote, inline `<code>`, `.text`, `.stack`                                                    |
| Form       | Field and 18 controls: text, number, date, select, Combobox, tags, checkboxes, switches, colors, files… with validation                  |
| Feedback   | Toast, Announcement, EmptyState, NotificationList, Tooltip, Loader, ProgressBar, ProgressCircle                                          |
| Dialogs    | Modal, Confirm, AlertDialog, Popover                                                                                                     |
| Data       | Table, List, DescriptionList                                                                                                             |
| Charts     | ColumnChart, LineChart, PieChart, DonutChart                                                                                             |

## Documentation

The docs live in [`docs/`](./docs/README.md):

- [Getting started](./docs/getting-started.md)
- [Principles and design values](./docs/principles.md) — the rules and the
  visual language behind every component
- [Theming](./docs/theming.md), [Tokens](./docs/tokens.md),
  [Responsive](./docs/responsive.md), [Forms](./docs/forms.md)
- [Every component](./docs/components/README.md), with its props, classes,
  accessibility notes and custom properties

## Browser support

The latest versions of Chrome, Edge, Firefox and Safari. Odium builds on modern
HTML and CSS (popover, `<dialog>`, `@starting-style`, relative colors) and ships
no polyfills. The newest touches — like the QuickMenu's sliding marker, drawn
with CSS anchor positioning — have a plain fallback where they aren't
supported yet.

## Contributing

Want to help? Everything about the repository — setup, structure, conventions
and releases — is in [CONTRIBUTING.md](./CONTRIBUTING.md).

## License

[MIT](./LICENSE) © Magalon
