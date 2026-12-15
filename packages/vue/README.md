# @odium-ui/vue

The Vue components of [Odium](https://github.com/myeti/odium-ui), a dark-first UI library for data-heavy
apps: app shell, navigation, forms with validation, tables, charts, dialogs,
toasts, a ⌘K command palette, sign-in and sign-up. For Vue 3.5+, typed, with no other runtime
dependency.

```bash
npm install @odium-ui/vue
```

The components bring the markup and the behavior; the styles come from
[`@odium-ui/sass`](https://www.npmjs.com/package/@odium-ui/sass), installed with it.
Load them once, at your app's entry point — `@use '@odium-ui/sass';` in your
SCSS, or `import '@odium-ui/sass/css'` — then:

```vue
<script setup lang="ts">
import { Button, Panel, StatCard } from '@odium-ui/vue'
</script>

<template>
  <Panel title="This month">
    <StatCard label="Revenue" value="€184,210" :delta="12.4" caption="vs last month" />
    <template #footer>
      <Button main plain small>Open report</Button>
    </template>
  </Panel>
</template>
```

One component at a time works too: `import { Button } from '@odium-ui/vue/button'`.

- [Getting started](https://github.com/myeti/odium-ui/blob/main/docs/getting-started.md) — install, styles, fonts
- [Every component](https://github.com/myeti/odium-ui/blob/main/docs/components/README.md), with its props and
  accessibility notes

[MIT](https://github.com/myeti/odium-ui/blob/main/LICENSE) © Magalon
