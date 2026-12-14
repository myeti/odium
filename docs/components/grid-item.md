# GridItem

A cell of a [Grid](./grid.md), spanning columns and rows. Full width below `tablet`.

Its columns can change with the **width of the grid's container**, not the
screen's: beside a MainMenu, a 1280px window leaves the page about 950px.
`span-cols` applies from a 36rem container (below, items stack),
`span-cols-medium` from 48rem, `span-cols-large` from 64rem, each inheriting
the smaller one. A span of **0 hides** the item at that width — where items
sit side by side; on phones, all stack.

```vue
<!-- Panes: three from a large container; below, the list with the folders or the message -->
<GridItem :span-cols="selected ? 0 : 4" :span-cols-large="2">Folders</GridItem>
<GridItem :span-cols="selected ? 5 : 8" :span-cols-large="4">Messages</GridItem>
<GridItem :span-cols="selected ? 7 : 0" :span-cols-large="6">Message</GridItem>
```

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

| Vue                | React            | Type      | Default                                                                                                                  |
| ------------------ | ---------------- | --------- | ------------------------------------------------------------------------------------------------------------------------ |
| `span-cols`        | `spanCols`       | `number`  | `1`                                                                                                                      |
| `span-rows`        | `spanRows`       | `number`  | `1`                                                                                                                      |
| `span-cols-medium` | `spanColsMedium` | `number`  | `span-cols` — from a 48rem container; 0 hides                                                                            |
| `span-cols-large`  | `spanColsLarge`  | `number`  | `span-cols-medium` — from a 64rem container; 0 hides                                                                     |
| `sticky`           | `sticky`         | `boolean` | `false` — stays in view while the grid scrolls (a side card), under the Page's sticky header (`--od-page-sticky-offset`) |

## Custom properties

| Variable                     | Default                      |
| ---------------------------- | ---------------------------- |
| `--od-grid-item-cols`        | `1`                          |
| `--od-grid-item-cols-medium` | `--od-grid-item-cols`        |
| `--od-grid-item-cols-large`  | `--od-grid-item-cols-medium` |
| `--od-grid-item-rows`        | `1`                          |
