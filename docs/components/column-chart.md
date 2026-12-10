# ColumnChart

Vertical columns over categories: one series, several **grouped** side by side,
or **stacked**. Columns are capsules — both ends fully round — filled with a
soft gradient of their series color, and grow from the baseline on mount; a
stack is one capsule, its segments touching. Negative values hang from the 0
baseline. No line runs along the plot's bottom edge. See [Charts](./charts.md) for the shared data
model, colors and accessibility.

## Usage

```vue
<ColumnChart
  :labels="['Jan', 'Feb', 'Mar']"
  :series="[
    { name: 'Online', values: [48200, 51400, 56900] },
    { name: 'Retail', values: [31800, 29400, 33100] },
  ]"
  title="Revenue by channel"
/>
<ColumnChart :labels="weeks" :series="tickets" stacked height="12rem" :format="(v) => `${v} tickets`" />
```

```tsx
<ColumnChart labels={months} series={revenue} title="Revenue by channel" />
<ColumnChart labels={weeks} series={tickets} stacked height="12rem" />
```

```html
<div class="column-chart">
  <div class="column-chart_chart">
    <div class="column-chart_ticks" aria-hidden="true">
      <span class="column-chart_tick" style="inset-block-start: 0%">60K</span>…
    </div>
    <div class="column-chart_plot" tabindex="0" role="img" aria-label="Revenue by channel">
      <svg class="column-chart_svg" viewBox="0 0 640 224" aria-hidden="true">
        <defs><linearGradient id="…">…</linearGradient></defs>
        <rect class="column-chart_band" … />
        <line class="column-chart_gridline" … />
        <g class="column-chart_group" style="--od-column-chart-index: 0; transform-origin: 0 224px">
          <path class="column-chart_column" d="…" fill="url(#…)" />
          …
        </g>
        …
      </svg>
      <span class="column-chart_anchor" style="…"></span>
    </div>
    <div class="column-chart_labels" aria-hidden="true">
      <span class="column-chart_label" style="inset-inline-start: 16.7%">Jan</span>…
    </div>
  </div>
  <ul class="column-chart_legend">
    <li class="column-chart_legend-item" style="--od-column-chart-color: var(--od-color-chart-1)">
      <span class="column-chart_swatch"></span>Online
    </li>
    …
  </ul>
  <table class="column-chart_table">
    …
  </table>
  <div class="column-chart_status" aria-live="polite"></div>
</div>
<div class="tooltip" popover="manual" role="tooltip">…</div>
```

The geometry (paths, positions) is computed by the Vue / React components from
the plot's measured size; the plain HTML is for reference.

## Elements

| Class                       | Description                                                                                  |
| --------------------------- | -------------------------------------------------------------------------------------------- |
| `.column-chart`             | Block                                                                                        |
| `.column-chart_chart`       | Grid: value axis, plot, category axis; `height` high                                         |
| `.column-chart_ticks`       | Value axis, on the inline-start (as wide as its widest label)                                |
| `.column-chart_tick`        | A value label, level with its gridline                                                       |
| `.column-chart_plot`        | The focusable plot (`role="img"`)                                                            |
| `.column-chart_svg`         | Marks; mirrored in RTL                                                                       |
| `.column-chart_band`        | Highlight behind the hovered / focused label (`.active`)                                     |
| `.column-chart_gridline`    | Horizontal hairline (none at the plot's bottom edge); `.zero` for a baseline inside the plot |
| `.column-chart_group`       | A label's columns (grow-in, staggered)                                                       |
| `.column-chart_column`      | A column or stack segment (`.dimmed` when another one is active)                             |
| `.column-chart_anchor`      | Invisible box the Tooltip is attached to                                                     |
| `.column-chart_labels`      | Category axis                                                                                |
| `.column-chart_label`       | A category label, centered on its column(s)                                                  |
| `.column-chart_legend`      | Series legend (`<ul>`), wraps                                                                |
| `.column-chart_legend-item` | A series (`.dimmed` when another one is highlighted)                                         |
| `.column-chart_swatch`      | Series color                                                                                 |
| `.column-chart_table`       | Visually hidden data table                                                                   |
| `.column-chart_description` | Visually hidden description                                                                  |
| `.column-chart_status`      | Visually hidden live region (keyboard navigation)                                            |

## Modifiers

| Class      | Description                                                            |
| ---------- | ---------------------------------------------------------------------- |
| `.stacked` | Series stacked per label: one capsule per stack, its segments touching |

## Props

| Prop          | Type                        | Default                              | Description                                                              |
| ------------- | --------------------------- | ------------------------------------ | ------------------------------------------------------------------------ |
| `labels`      | `string[]`                  | required                             | Categories, in order                                                     |
| `series`      | `ColumnChartSeries[]`       | required                             | `{ name, values: (number \| null)[], color?, tone? }`                    |
| `stacked`     | `boolean`                   | `false`                              | Stack the series instead of grouping them                                |
| `format`      | `(value: number) => string` | compact on the axis, exact elsewhere | Value formatting                                                         |
| `height`      | `string` (CSS length)       | `16rem`                              | Plot + category axis                                                     |
| `legend`      | `boolean`                   | more than one series                 |                                                                          |
| `grid`        | `boolean`                   | `true`                               | Gridlines (a 0 line inside the plot, with negative values, always shows) |
| `min`, `max`  | `number`                    | nice, including 0                    | Value axis bounds                                                        |
| `title`       | `string`                    | `'Column chart'`                     | Accessible name, table caption                                           |
| `description` | `string`                    | —                                    | Summary, referenced by `aria-describedby`                                |

React: other props (`className`, `id`, `data-*`…) go to the root `<div>`.
Types: `ColumnChartSeries` (Vue and React), `ColumnChartProps` (React).

## Accessibility

- The plot is one tab stop, `role="img"` named by `title` (and described by
  `description`); a visually hidden `<table>` lists every value (rows: labels,
  columns: series).
- Keyboard, once focused: ←/→ previous / next label (following the reading
  direction), ↑/↓ next / previous series at that label, Home / End first /
  last label, Escape hides the tooltip. The focused value is announced by a
  polite live region.
- Every column shows a [Tooltip](./tooltip.md) on hover and focus (label,
  series, exact value); the whole label band is the pointer target.
- Columns are mirrored in RTL: the first label is on the inline-start.

## Custom properties

| Variable                   | Default                                      |
| -------------------------- | -------------------------------------------- |
| `--od-column-chart-height` | `16rem` (set by `height`)                    |
| `--od-column-chart-color`  | set inline on legend items: the series color |
| `--od-color-chart-1…6`     | theme palette (see [tokens](../tokens.md))   |
