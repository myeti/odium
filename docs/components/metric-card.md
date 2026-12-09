# MetricCard

A compact metric: an icon and a label, a large value with an optional muted
total (`/ 11`, `/ 7.6 GB`), an optional thin progress bar and a caption. With
`display`, a technical look: small label, large monospaced value and a short
accent bar. See also [StatCard](./stat-card.md) for KPIs with a trend.

## Usage

```vue
<MetricCard label="Memory" :icon="LayersIcon" value="2.2 GB" total="7.6 GB" :progress="29" caption="29% used" />
<MetricCard display label="Workflows" value="96" :progress="28" invert />
```

```tsx
<MetricCard label="CPU" icon={<CpuIcon />} value="5.4%" progress={5.4} caption="4 cores · load 0.75" />
```

```html
<div class="metric-card">
  <div class="metric-card_header">
    <span class="metric-card_icon">…</span>
    <span class="metric-card_label">Memory</span>
  </div>
  <div class="metric-card_value">
    <span class="metric-card_number">2.2 GB</span>
    <span class="metric-card_total">/ 7.6 GB</span>
  </div>
  <div
    class="metric-card_bar"
    role="progressbar"
    aria-label="Memory"
    aria-valuemin="0"
    aria-valuemax="100"
    aria-valuenow="29"
    style="--od-metric-card-progress: 29%"
  >
    <span class="metric-card_fill"></span>
  </div>
  <p class="metric-card_caption">29% used</p>
</div>
```

## Elements

| Class                  | Description                         |
| ---------------------- | ----------------------------------- |
| `.metric-card`         | Block                               |
| `.metric-card_header`  | Icon + label                        |
| `.metric-card_icon`    | Icon                                |
| `.metric-card_label`   | Label                               |
| `.metric-card_value`   | Number + total                      |
| `.metric-card_number`  | The value                           |
| `.metric-card_total`   | `/ total`, muted                    |
| `.metric-card_bar`     | Progress bar (`role="progressbar"`) |
| `.metric-card_fill`    | Its fill, in the tone               |
| `.metric-card_caption` | Caption                             |

## Modifiers

| Class      | Description                                                              |
| ---------- | ------------------------------------------------------------------------ |
| `.display` | Small label, large monospaced value, short accent bar                    |
| Tones      | `main` (default), `danger`, `warn`, `success`, `invert`: the bar's color |

## Props

| Prop       | Type                                            | Description                 |
| ---------- | ----------------------------------------------- | --------------------------- |
| `label`    | `string`                                        | Required                    |
| `value`    | `string \| number`                              | Required, already formatted |
| `total`    | `string \| number`                              | Shown as `/ total`          |
| `caption`  | `string`                                        |                             |
| `icon`     | Vue: `string \| Component` · React: `ReactNode` |                             |
| `progress` | `number` (0–100)                                | Shows the bar               |
| `display`  | `boolean`                                       |                             |

## Accessibility

The bar is a `progressbar` named by the label, with its value; numbers keep
their order in RTL.

## Custom properties

| Variable                   | Default                   |
| -------------------------- | ------------------------- |
| `--od-metric-card-bg`      | `var(--od-color-surface)` |
| `--od-metric-card-padding` | `var(--od-space-l)`       |
