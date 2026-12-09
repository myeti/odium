# NavGroup

A small label followed by [NavItem](./nav-item.md)s, inside a [Nav](./nav.md).
When the menu is retracted, the label is replaced by a separator.

## Usage

```vue
<NavGroup label="Admin">
  <NavItem title="Users" to="/users" />
</NavGroup>
```

```html
<li class="nav-group">
  <span class="nav-group_label" id="g1">Admin</span>
  <ul class="nav-group_list" aria-labelledby="g1">
    …
  </ul>
</li>
```

## Elements

| Class              | Description     |
| ------------------ | --------------- |
| `.nav-group`       | Block — `<li>`  |
| `.nav-group_label` | Label           |
| `.nav-group_list`  | `<ul>` of items |

## Props

| Prop    | Type     | Description |
| ------- | -------- | ----------- |
| `label` | `string` | Required    |

## Accessibility

The list is named by its label (`aria-labelledby`); the label stays announced
when the menu is retracted.
