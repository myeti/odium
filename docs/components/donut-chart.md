# DonutChart

A [PieChart](./pie-chart.md) with a hole: the center shows the total — or the
share and label of the hovered / focused slice — or any content you put there.
Same slices, legend, tooltips and keyboard as the PieChart. See
[Charts](./charts.md) for the shared data model, colors and accessibility.

## Usage

```vue
<DonutChart :items="budget" :format="(v) => euros.format(v)" title="Budget by department" total-label="Annual budget" />

<DonutChart :items="tasks" :thickness="0.18" title="Sprint progress">
  <span class="donut-chart_total">68%</span>
  <span class="donut-chart_total-label">done</span>
</DonutChart>
```

```tsx
<DonutChart items={budget} title="Budget by department" totalLabel="Annual budget" />
<DonutChart items={tasks} thickness={0.18} center={<span className="donut-chart_total">68%</span>} />
```

```html
<div class="donut-chart">
  <div class="donut-chart_body">
    <div
      class="donut-chart_figure"
      tabindex="0"
      role="img"
      aria-label="Budget by department"
      style="--od-donut-chart-thickness: 0.3"
    >
      <svg class="donut-chart_svg" viewBox="0 0 100 100" aria-hidden="true">
        <g class="donut-chart_slices">
          <path
            class="donut-chart_slice"
            d="…"
            stroke-width="2.4"
            style="--od-donut-chart-color: var(--od-color-chart-1)"
          />
          …
        </g>
      </svg>
      <div class="donut-chart_center">
        <span class="donut-chart_total">€4M</span>
        <span class="donut-chart_total-label">Annual budget</span>
      </div>
      <span class="donut-chart_anchor" style="…"></span>
    </div>
    <ul class="donut-chart_legend">
      …
    </ul>
  </div>
  <table class="donut-chart_table">
    …
  </table>
  <div class="donut-chart_status" aria-live="polite"></div>
</div>
```

## Elements

The PieChart's elements with the `donut-chart` block (`.donut-chart_figure`,
`.donut-chart_slice`, `.donut-chart_legend-item`…), plus:

| Class                      | Description                                                    |
| -------------------------- | -------------------------------------------------------------- |
| `.donut-chart_center`      | Content of the hole (default slot / `center`), fits inside it  |
| `.donut-chart_total`       | Large value: the total, or the active slice's share            |
| `.donut-chart_total-label` | Muted line under it: `totalLabel`, or the active slice's label |

## Props

The PieChart's props (`items`, `format`, `legend`, `size`, `title`,
`description`, `valueLabel`, `shareLabel`; default `title`: `'Donut chart'`),
plus:

| Vue slot / prop | React prop   | Type        | Default   | Description                                    |
| --------------- | ------------ | ----------- | --------- | ---------------------------------------------- |
| `thickness`     | `thickness`  | `number`    | `0.3`     | Ring thickness, as a share of the radius (0–1) |
| `total-label`   | `totalLabel` | `string`    | `'Total'` | Under the total                                |
| default slot    | `center`     | `ReactNode` | total     | Replaces the center's content                  |

Types: `DonutChartItem` (Vue and React), `DonutChartProps` (React).

## Accessibility

As the [PieChart](./pie-chart.md#accessibility). The center is part of the
`role="img"` figure, so it isn't read on its own: put what it says in
`description` (or the title) when it matters; every value and share is in the data table.

## Custom properties

| Variable                     | Default                                       |
| ---------------------------- | --------------------------------------------- |
| `--od-donut-chart-size`      | `12rem` (set by `size`)                       |
| `--od-donut-chart-thickness` | set inline by `thickness` (sizes the center)  |
| `--od-donut-chart-color`     | set inline per slice / legend item: its color |
| `--od-color-chart-1…6`       | theme palette (see [tokens](../tokens.md))    |
