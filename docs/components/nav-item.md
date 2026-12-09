# NavItem

A menu entry: icon, title, optional subtitle and tag. Inside a [Nav](./nav.md)
or [NavGroup](./nav-group.md). When the menu is retracted, only the icon
remains and the tag becomes a dot.

With nested NavItems it becomes a toggle for its sub-items. It opens when one
of them becomes the current page — at load, once the router has marked it, or
after a navigation — and otherwise keeps the state the user left it in.

## Usage

```vue
<NavItem title="Users" subtitle="Manage access" to="/users" :icon="UsersIcon" tag="New" />
```

```tsx
<NavItem title="Users" subtitle="Manage access" to="/users" icon={<UsersIcon />} tag="New" />
```

```html
<li class="nav-item">
  <a class="nav-item_link active" href="/users" aria-current="page">
    <span class="nav-item_icon"><svg aria-hidden="true">…</svg></span>
    <span class="nav-item_text">
      <span class="nav-item_title">Users</span>
      <span class="nav-item_subtitle">Manage access</span>
    </span>
    <span class="nav-item_tag">New</span>
  </a>
</li>
```

## Elements

| Class                | Description                                    |
| -------------------- | ---------------------------------------------- |
| `.nav-item`          | Block — `<li>`                                 |
| `.nav-item_link`     | `<a>`, router link, or `<button>` without `to` |
| `.nav-item_icon`     | Icon                                           |
| `.nav-item_text`     | Title + subtitle wrapper                       |
| `.nav-item_title`    | Title                                          |
| `.nav-item_subtitle` | Subtitle                                       |
| `.nav-item_tag`      | Tag (badge)                                    |

## Modifiers

| Class     | Applies to       | Description  |
| --------- | ---------------- | ------------ |
| `.active` | `.nav-item_link` | Current page |

## Props

| Prop       | Type                                             | Description                                |
| ---------- | ------------------------------------------------ | ------------------------------------------ |
| `title`    | `string`                                         | Required                                   |
| `subtitle` | `string`                                         |                                            |
| `icon`     | Vue: `string \| Component` · React: `ReactNode`  | A string is used as an image URL           |
| `to`       | Vue: `string \| RouteLocation` · React: `string` | Route. Without it the item is a `<button>` |
| `tag`      | `string`                                         |                                            |
| `active`   | `boolean`                                        | Forces the active state                    |

Vue: with vue-router, `active` is set automatically by `RouterLink`. Also has an `icon` slot.
React: links render with MainMenu's `linkAs`.

## Accessibility

- The active item has `aria-current="page"`.
- The icon is decorative; when retracted, the title stays announced and is
  shown as a tooltip.

## Custom properties

| Variable                      | Default                        |
| ----------------------------- | ------------------------------ |
| `--od-nav-item-active-bg`     | `var(--od-color-primary-soft)` |
| `--od-nav-item-active-shadow` | `var(--od-shadow-s-center)`    |
