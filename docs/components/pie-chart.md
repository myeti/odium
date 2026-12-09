# PieChart

The parts of a whole, at a glance — best with 2 to 6 slices of clearly
different sizes (compare close values with a [ColumnChart](./column-chart.md)).
Slices are separated by small parallel gaps and have rounded corners; the
hovered / focused one moves out and the others dim. The legend lists every
item with its value and share. See [Charts](./charts.md) for the shared data
model, colors and accessibility. With a hole: [DonutChart](./donut-chart.md).

## Usage

```vue
<PieChart
  :items="[
    { label: 'Organic search', value: 48210 },
    { label: 'Direct', value: 27640 },
    { label: 'Referral', value: 14980 },
  ]"
  title="Sessions by traffic source"
/>
```

```tsx
<PieChart items={sources} title="Sessions by traffic source" size="10rem" />
```

```html
<div class="pie-chart">
  <div class="pie-chart_body">
    <div class="pie-chart_figure" tabindex="0" role="img" aria-label="Sessions by traffic source">
      <svg class="pie-chart_svg" viewBox="0 0 100 100" aria-hidden="true">
        <g class="pie-chart_slices">
          <path
            class="pie-chart_slice"
            d="…"
            stroke-width="2.4"
            style="--od-pie-chart-color: var(--od-color-chart-1)"
          />
          …
        </g>
      </svg>
      <span class="pie-chart_anchor" style="…"></span>
    </div>
    <ul class="pie-chart_legend">
      <li class="pie-chart_legend-item" style="--od-pie-chart-color: var(--od-color-chart-1)">
        <span class="pie-chart_swatch"></span>
        <span class="pie-chart_legend-label">Organic search</span>
        <span class="pie-chart_legend-value">48,210</span>
        <span class="pie-chart_legend-share">53.2%</span>
      </li>
      …
    </ul>
  </div>
  <table class="pie-chart_table">
    …
  </table>
  <div class="pie-chart_status" aria-live="polite"></div>
</div>
```

## Elements

| Class                                                                           | Description                                                           |
| ------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| `.pie-chart`                                                                    | Block; a size container (`container-type: inline-size`)               |
| `.pie-chart_body`                                                               | The pie and its legend: side by side from `26rem` wide, stacked below |
| `.pie-chart_figure`                                                             | The focusable pie (`role="img"`), `size` wide                         |
| `.pie-chart_svg`                                                                | Slices, clockwise from 12 o'clock; mirrored in RTL                    |
| `.pie-chart_slices`                                                             | All slices (spin-in on mount)                                         |
| `.pie-chart_slice`                                                              | A slice (`.active`: moved out, `.dimmed`: another one is active)      |
| `.pie-chart_anchor`                                                             | Invisible point the Tooltip is attached to, beside the pie            |
| `.pie-chart_legend`                                                             | Legend (`<ul>`): a grid whose columns line up                         |
| `.pie-chart_legend-item`                                                        | An item (`.dimmed` when another one is active)                        |
| `.pie-chart_swatch`                                                             | Slice color                                                           |
| `.pie-chart_legend-label`, `.pie-chart_legend-value`, `.pie-chart_legend-share` | Label, value, share                                                   |
| `.pie-chart_table`, `.pie-chart_description`, `.pie-chart_status`               | Visually hidden data table, description and live region               |

## Props

| Prop                         | Type                        | Default                   | Description                                            |
| ---------------------------- | --------------------------- | ------------------------- | ------------------------------------------------------ |
| `items`                      | `PieChartItem[]`            | required                  | `{ label, value, color? }`; negative values count as 0 |
| `format`                     | `(value: number) => string` | exact, grouped (`48,210`) | Value formatting                                       |
| `legend`                     | `boolean`                   | `true`                    |                                                        |
| `size`                       | `string` (CSS length)       | `12rem`                   | Diameter (shrinks to fit)                              |
| `title`                      | `string`                    | `'Pie chart'`             | Accessible name, table caption                         |
| `description`                | `string`                    | —                         | Summary, referenced by `aria-describedby`              |
| `value-label` / `valueLabel` | `string`                    | `'Value'`                 | Data table header                                      |
| `share-label` / `shareLabel` | `string`                    | `'Share'`                 | Data table header                                      |

React: other props go to the root `<div>`. Types: `PieChartItem` (Vue and
React), `PieChartProps` (React).

## Accessibility

- The pie is one tab stop, `role="img"` named by `title` (and described by
  `description`); a visually hidden `<table>` lists every item with its value
  and share. The visible legend shows them too.
- Keyboard, once focused: →/↓ next slice, ←/↑ previous one (← / → follow the
  reading direction), Home / End first / last, Escape hides the tooltip. The
  focused slice is announced by a polite live region.
- Every slice shows a [Tooltip](./tooltip.md) (label, value, share) on hover
  and focus, beside the pie on the slice's side. Hovering a legend item
  activates its slice.
- Mirrored in RTL: slices turn counter-clockwise.

## Custom properties

| Variable               | Default                                       |
| ---------------------- | --------------------------------------------- |
| `--od-pie-chart-size`  | `12rem` (set by `size`)                       |
| `--od-pie-chart-color` | set inline per slice / legend item: its color |
| `--od-color-chart-1…6` | theme palette (see [tokens](../tokens.md))    |
