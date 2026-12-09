# Nav

Navigation list. Contains [NavGroup](./nav-group.md) and
[NavItem](./nav-item.md), in any order.

## Usage

```vue
<Nav>
  <NavItem title="Home" to="/" />
  <NavGroup label="Admin">
    <NavItem title="Users" to="/users" />
  </NavGroup>
</Nav>
```

```html
<nav class="nav" aria-label="Main navigation">
  <ul class="nav_list">
    <li class="nav-item">…</li>
    <li class="nav-group">…</li>
  </ul>
</nav>
```

## Elements

| Class       | Description     |
| ----------- | --------------- |
| `.nav`      | Block — `<nav>` |
| `.nav_list` | `<ul>`          |

## Props

| Prop    | Type     | Default             | Description                    |
| ------- | -------- | ------------------- | ------------------------------ |
| `label` | `string` | `'Main navigation'` | Accessible name of the `<nav>` |

## Accessibility

A `navigation` landmark named by `label`; give each `Nav` on a page a distinct label.
