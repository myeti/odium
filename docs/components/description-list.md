# DescriptionList

Label / value pairs — a `<dl>` of [DescriptionItems](./description-item.md):
details of a customer, an invoice, a server. Stacked by default, `inline` puts
each label beside its value, `divided` rules the items, `columns` lays them in
columns. Narrow containers go back to one column, stacked.

## Usage

```vue
<DescriptionList inline divided>
  <DescriptionItem label="Status"><Badge success dot label="Paid" /></DescriptionItem>
  <DescriptionItem label="Amount" value="€1,250.00" />
</DescriptionList>
```

```tsx
<DescriptionList columns={3}>
  <DescriptionItem label="Plan" value="Team" />
</DescriptionList>
```

```html
<dl class="description-list inline divided">
  <div class="description-item">
    <dt class="description-item_term">Amount</dt>
    <dd class="description-item_details">€1,250.00</dd>
  </div>
</dl>
```

## Elements

| Class               | Description            |
| ------------------- | ---------------------- |
| `.description-list` | Block — `<dl>`, a grid |

## Modifiers

| Class      | Description                                                                                  |
| ---------- | -------------------------------------------------------------------------------------------- |
| `.inline`  | Label beside the value (`--od-description-list-term-width`); stacked under a 28rem container |
| `.divided` | A rule under each item                                                                       |

## Props

| Vue prop  | React prop | Type      | Description                                   |
| --------- | ---------- | --------- | --------------------------------------------- |
| `columns` | `columns`  | `number`  | Columns of items; one under a 36rem container |
| `inline`  | `inline`   | `boolean` |                                               |
| `divided` | `divided`  | `boolean` |                                               |

## Accessibility

A native description list: screen readers announce the pairs. Each pair is
wrapped in a `<div>`, which HTML allows in a `<dl>`.

## Custom properties

| Variable                           | Default                |
| ---------------------------------- | ---------------------- |
| `--od-description-list-columns`    | `1` (set by `columns`) |
| `--od-description-list-term-width` | `12rem`                |
| `--od-description-list-gap`        | `var(--od-space-m)`    |
