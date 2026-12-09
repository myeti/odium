# Grid

Column grid for [GridItem](./grid-item.md)s. Collapses to a single column
below `tablet`.

## Usage

```vue
<Grid :cols="12">
  <GridItem :span-cols="8" :span-rows="2">…</GridItem>
  <GridItem :span-cols="4">…</GridItem>
</Grid>
```

```html
<div class="grid" style="--od-grid-cols: 12">…</div>
```

## Elements

| Class   | Description |
| ------- | ----------- |
| `.grid` | Block       |

## Props

| Prop   | Type      | Default | Description                                                                                      |
| ------ | --------- | ------- | ------------------------------------------------------------------------------------------------ |
| `cols` | `number`  | `12`    | Number of columns                                                                                |
| `fill` | `boolean` | `false` | Takes the remaining height of a column (a `screen` [Page](./page.md#layouts)); its rows share it |

## Custom properties

| Variable               | Default             |
| ---------------------- | ------------------- |
| `--od-grid-cols`       | `12`                |
| `--od-grid-gap`        | `var(--od-space-l)` |
| `--od-grid-row-height` | `auto`              |
