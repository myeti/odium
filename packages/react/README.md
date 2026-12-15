# @odium-ui/react

The React components of [Odium](https://github.com/myeti/odium-ui), a dark-first UI library for data-heavy
apps: app shell, navigation, forms with validation, tables, charts, dialogs,
toasts, a ⌘K command palette, sign-in and sign-up. For React 19+, typed, with no other runtime
dependency.

```bash
npm install @odium-ui/react
```

The components bring the markup and the behavior; the styles come from
[`@odium-ui/sass`](https://www.npmjs.com/package/@odium-ui/sass), installed with it.
Load them once, at your app's entry point — `@use '@odium-ui/sass';` in your
SCSS, or `import '@odium-ui/sass/css'` — then:

```tsx
import { Button, Panel, StatCard } from '@odium-ui/react'

export function ThisMonth() {
  return (
    <Panel
      title="This month"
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

Every component is a client component (`'use client'`), ready for React Server
Components frameworks.

One component at a time works too: `import { Button } from '@odium-ui/react/button'`.

- [Getting started](https://github.com/myeti/odium-ui/blob/main/docs/getting-started.md) — install, styles, fonts
- [Every component](https://github.com/myeti/odium-ui/blob/main/docs/components/README.md), with its props and
  accessibility notes

[MIT](https://github.com/myeti/odium-ui/blob/main/LICENSE) © Magalon
