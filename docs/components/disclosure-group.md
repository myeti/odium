# DisclosureGroup

Draws consecutive [Disclosure](./disclosure.md)s as one bordered block,
separated by rules — an FAQ, an accordion. With `exclusive`, only one item is
open at a time (native `<details name>`).

## Usage

```vue
<DisclosureGroup exclusive>
  <Disclosure title="Can I export my dashboards?">…</Disclosure>
  <Disclosure title="How long is data kept?">…</Disclosure>
</DisclosureGroup>
```

```tsx
<DisclosureGroup exclusive>
  <Disclosure title="Can I export my dashboards?">…</Disclosure>
  <Disclosure title="How long is data kept?">…</Disclosure>
</DisclosureGroup>
```

```html
<div class="disclosure-group">
  <details class="disclosure" name="faq">…</details>
  <details class="disclosure" name="faq">…</details>
</div>
```

## Elements

| Class               | Description                                                                     |
| ------------------- | ------------------------------------------------------------------------------- |
| `.disclosure-group` | Block — `<div>`: the border, radius and background; its Disclosures lose theirs |

## Props

| Prop        | Type      | Default | Description                                               |
| ----------- | --------- | ------- | --------------------------------------------------------- |
| `exclusive` | `boolean` | `false` | One open item at a time: the items get a generated `name` |
| `name`      | `string`  |         | Explicit shared name (implies `exclusive`)                |

An item's own `name` prop wins over the group's.

## Accessibility

- Exclusivity is native: opening an item closes the open one, and each item
  keeps its own `<details>` semantics.
- The group is a plain `<div>`; add a heading before it if needed.

## Custom properties

| Variable                   | Default                   |
| -------------------------- | ------------------------- |
| `--od-disclosure-group-bg` | `var(--od-color-surface)` |
