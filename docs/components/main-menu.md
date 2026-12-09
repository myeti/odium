# MainMenu

Application menu, fixed on the inline-start side (left in LTR, right in RTL),
retractable to a narrow rail. Only its body scrolls.

By default it floats: a small gap separates it from the viewport edges and from
the page, and all its corners are rounded. `attached` sticks it to the edge,
full height; the gap with the page stays the same.

Children: [Brand](./brand.md) in the header, [Nav](./nav.md) in the body,
[UserCard](./user-card.md) in the footer.

## Usage

Place it **before** a [Page](./page.md), as a sibling: the page is offset by the
menu's width automatically.

### Vue

```vue
<script setup>
import { ref } from 'vue'
import { MainMenu, Brand, Nav, NavGroup, NavItem, UserCard, Page } from '@odium-ui/vue'
const retracted = ref(false)
</script>

<template>
  <MainMenu v-model:retracted="retracted">
    <template #header><Brand title="Acme" logo="/logo.svg" /></template>
    <Nav>
      <NavItem title="Home" to="/" :icon="HouseIcon" />
    </Nav>
    <template #footer><UserCard username="Ada Lovelace" /></template>
  </MainMenu>
  <Page>…</Page>
</template>
```

### React

```tsx
import { Link } from 'react-router'
import { MainMenu, Brand, Nav, NavItem, UserCard, Page } from '@odium-ui/react'

<MainMenu
  header={<Brand title="Acme" logo="/logo.svg" />}
  footer={<UserCard username="Ada Lovelace" />}
  linkAs={Link}
>
  <Nav>
    <NavItem title="Home" to="/" icon={<HouseIcon />} />
  </Nav>
</MainMenu>
<Page>…</Page>
```

### HTML

```html
<aside class="main-menu" id="menu">
  <button class="main-menu_toggle" type="button" aria-label="Toggle menu" aria-expanded="true" aria-controls="menu">
    <svg class="main-menu_toggle-icon">…</svg>
  </button>
  <div class="main-menu_header">…</div>
  <div class="main-menu_body">…</div>
  <div class="main-menu_footer">…</div>
</aside>
```

## Elements

| Class                    | Description                                    |
| ------------------------ | ---------------------------------------------- |
| `.main-menu`             | Block — `<aside>`, fixed                       |
| `.main-menu_toggle`      | Retract / expand button on the inline-end edge |
| `.main-menu_toggle-icon` | Chevron, mirrored in RTL                       |
| `.main-menu_header`      | Header slot                                    |
| `.main-menu_body`        | Body slot — the only scrollable part           |
| `.main-menu_footer`      | Footer slot                                    |

## Modifiers

| Class        | Applies to   | Description                                                                  |
| ------------ | ------------ | ---------------------------------------------------------------------------- |
| `.retracted` | `.main-menu` | Narrow rail: only the brand logo, nav icons and avatar remain                |
| `.attached`  | `.main-menu` | Full height against the viewport edge, square corners (no gap with the edge) |
| `.open`      | `.main-menu` | Below `tablet`: the drawer is open (set by script)                           |

## Props

| Vue                               | React                                                  | Type          | Default         | Description                                           |
| --------------------------------- | ------------------------------------------------------ | ------------- | --------------- | ----------------------------------------------------- |
| `v-model:retracted`               | `retracted` / `defaultRetracted` / `onRetractedChange` | `boolean`     | `false`         | Retracted state                                       |
| `toggle-label`                    | `toggleLabel`                                          | `string`      | `'Toggle menu'` | Accessible name of the toggle button                  |
| `attached`                        | `attached`                                             | `boolean`     | `false`         | Against the edge instead of floating                  |
| —                                 | `linkAs`                                               | `ElementType` | `'a'`           | Router link used by NavItem / UserCard, receives `to` |
| slots `header`, default, `footer` | `header`, `children`, `footer`                         |               |                 | Content                                               |

In Vue, links use `RouterLink` automatically when vue-router is installed.

## Responsive

Below `tablet`, the menu is an **off-canvas drawer**: hidden, the page taking
the whole width. The [PageHeader](./page-header.md)'s menu button opens it
(`.open`) over the dimmed page; Escape, a click outside, its own toggle or
following one of its links closes it. Opened, the focus moves into it; closed
with Escape or the toggle, back to the menu button. `retracted` doesn't apply
to the drawer, always expanded.

The button and the menu share their state through a small store
(`utils/main-menu`): one MainMenu per document.

## Accessibility

- The toggle is a `<button>` with `aria-expanded` and `aria-controls` (the drawer's state below `tablet`).
- When retracted, texts are visually hidden but still announced; nav items
  get a `title` tooltip.

## Custom properties

| Variable                         | Default                                                                           |
| -------------------------------- | --------------------------------------------------------------------------------- |
| `--od-main-menu-width`           | `18rem`                                                                           |
| `--od-main-menu-width-retracted` | `4rem`                                                                            |
| `--od-main-menu-bg`              | `var(--od-color-surface)`                                                         |
| `--od-main-menu-shadow`          | `var(--od-shadow-m)`                                                              |
| `--od-main-menu-z`               | `100`                                                                             |
| `--od-main-menu-gap`             | `var(--od-space-m)` — space to the viewport edges and to the page (floating only) |
| `--od-main-menu-header-height`   | `4rem` — also the PageHeader's height, so both align                              |
| `--od-main-menu-backdrop`        | the background color at 60% — behind the open drawer                              |

Set the widths on `:root` (or a common ancestor) so the Page offset follows.
