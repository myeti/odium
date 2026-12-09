# GridItem

A cell of a [Grid](./grid.md), spanning columns and rows. Full width below `tablet`.

## Usage

```vue
<GridItem :span-cols="8" :span-rows="2">…</GridItem>
```

```tsx
<GridItem spanCols={8} spanRows={2}>
  …
</GridItem>
```

```html
<div class="grid-item" style="--od-grid-item-cols: 8; --od-grid-item-rows: 2">…</div>
```

## Elements

| Class        | Description |
| ------------ | ----------- |
| `.grid-item` | Block       |

## Props

| Vue         | React      | Type      | Default                                                                                                                  |
| ----------- | ---------- | --------- | ------------------------------------------------------------------------------------------------------------------------ |
| `span-cols` | `spanCols` | `number`  | `1`                                                                                                                      |
| `span-rows` | `spanRows` | `number`  | `1`                                                                                                                      |
| `sticky`    | `sticky`   | `boolean` | `false` — stays in view while the grid scrolls (a side card), under the Page's sticky header (`--od-page-sticky-offset`) |

## Custom properties

| Variable              | Default |
| --------------------- | ------- |
| `--od-grid-item-cols` | `1`     |
| `--od-grid-item-rows` | `1`     |
