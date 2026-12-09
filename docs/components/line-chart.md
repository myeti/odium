# LineChart

One or several lines over categories (days, hours…), smooth by default
(monotone: it never overshoots the data) or straight, with an optional `area`
fading out under each line. Lines draw themselves on mount; a `null` value
breaks the line. Hovering snaps a crosshair to the nearest label and the
tooltip lists every series. See [Charts](./charts.md) for the shared data
model, colors and accessibility.

## Usage

```vue
<LineChart
  :labels="days"
  :series="[
    { name: 'November', values: november },
    { name: 'October', values: october },
  ]"
  area
  title="Sessions per day"
/>
<LineChart :labels="hours" :series="latency" curve="linear" :format="(v) => `${v} ms`" height="12rem" />
```

```tsx
<LineChart labels={days} series={traffic} area title="Sessions per day" />
<LineChart labels={hours} series={latency} curve="linear" format={(v) => `${v} ms`} />
```

```html
<div class="line-chart area">
  <div class="line-chart_chart">
    <div class="line-chart_ticks" aria-hidden="true">
      <span class="line-chart_tick" style="inset-block-start: 0%">12K</span>…
    </div>
    <div class="line-chart_plot" tabindex="0" role="img" aria-label="Sessions per day">
      <svg class="line-chart_svg" viewBox="0 0 640 224" aria-hidden="true">
        <defs><linearGradient id="…">…</linearGradient></defs>
        <line class="line-chart_gridline" … />
        <path class="line-chart_area" d="…" fill="url(#…)" />
        <line class="line-chart_crosshair" … style="translate: 120px 0" />
        <g style="--od-line-chart-color: var(--od-color-chart-1)">
          <path class="line-chart_line" d="…" pathLength="1" />
          <circle class="line-chart_dot" … />
        </g>
        <circle class="line-chart_point" r="4.2" style="--od-line-chart-color: …; translate: 120px 80px" />
      </svg>
      <span class="line-chart_anchor" style="…"></span>
    </div>
    <div class="line-chart_labels" aria-hidden="true">
      <span class="line-chart_label start" style="inset-inline-start: 1.1%">Nov 1</span>…
    </div>
  </div>
  <ul class="line-chart_legend">
    <li class="line-chart_legend-item" style="--od-line-chart-color: …">
      <span class="line-chart_swatch"></span>November
    </li>
    …
  </ul>
  <table class="line-chart_table">
    …
  </table>
  <div class="line-chart_status" aria-live="polite"></div>
</div>
```

The geometry is computed by the Vue / React components from the plot's
measured size; the plain HTML is for reference.

## Elements

| Class                                                                | Description                                                                                      |
| -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| `.line-chart`                                                        | Block                                                                                            |
| `.line-chart_chart`                                                  | Grid: value axis, plot, category axis; `height` high                                             |
| `.line-chart_ticks`, `.line-chart_tick`                              | Value axis on the inline-start, a value label                                                    |
| `.line-chart_plot`                                                   | The focusable plot (`role="img"`)                                                                |
| `.line-chart_svg`                                                    | Marks; mirrored in RTL                                                                           |
| `.line-chart_gridline`                                               | Horizontal hairline; `.zero` for the baseline                                                    |
| `.line-chart_area`                                                   | Gradient fill under a line (with `area`)                                                         |
| `.line-chart_line`                                                   | A series' line, 2 thick (`.dimmed` when another series is highlighted)                           |
| `.line-chart_dot`                                                    | A value without neighbors (no line to draw)                                                      |
| `.line-chart_crosshair`                                              | Vertical hairline at the active label; glides between labels                                     |
| `.line-chart_point`                                                  | A series' point at the active label, ringed in the surface color (`.active`: highlighted series) |
| `.line-chart_anchor`                                                 | Invisible box the Tooltip is attached to                                                         |
| `.line-chart_labels`, `.line-chart_label`                            | Category axis; the first / last labels are aligned to the plot's edges (`.start`, `.end`)        |
| `.line-chart_legend`, `.line-chart_legend-item`                      | Series legend, wraps                                                                             |
| `.line-chart_swatch`                                                 | A short line key in the series color                                                             |
| `.line-chart_table`, `.line-chart_description`, `.line-chart_status` | Visually hidden data table, description and live region                                          |

## Modifiers

| Class   | Description                            |
| ------- | -------------------------------------- |
| `.area` | Set with `area`: fills under the lines |

## Props

| Prop          | Type                        | Default                                     | Description                                              |
| ------------- | --------------------------- | ------------------------------------------- | -------------------------------------------------------- |
| `labels`      | `string[]`                  | required                                    | Categories, in order                                     |
| `series`      | `LineChartSeries[]`         | required                                    | `{ name, values: (number \| null)[], color?, tone? }`    |
| `curve`       | `'smooth' \| 'linear'`      | `'smooth'`                                  | Monotone cubic curve, or straight segments               |
| `area`        | `boolean`                   | `false`                                     | Gradient fill under each line (the axis then includes 0) |
| `format`      | `(value: number) => string` | compact on the axis, exact elsewhere        | Value formatting                                         |
| `height`      | `string` (CSS length)       | `16rem`                                     | Plot + category axis                                     |
| `legend`      | `boolean`                   | more than one series                        |                                                          |
| `grid`        | `boolean`                   | `true`                                      | Gridlines                                                |
| `min`, `max`  | `number`                    | nice bounds of the data (with 0 for `area`) | Value axis bounds                                        |
| `title`       | `string`                    | `'Line chart'`                              | Accessible name, table caption                           |
| `description` | `string`                    | —                                           | Summary, referenced by `aria-describedby`                |

React: other props go to the root `<div>`. Types: `LineChartSeries` (Vue and
React), `LineChartProps` (React).

## Accessibility

- The plot is one tab stop, `role="img"` named by `title` (and described by
  `description`); a visually hidden `<table>` lists every value.
- Keyboard, once focused: ←/→ previous / next label (following the reading
  direction), Home / End first / last label, ↑/↓ highlight the next /
  previous series, Escape hides the tooltip. The values at the focused label
  (or of the highlighted series) are announced by a polite live region.
- The focusable unit is the label position: its [Tooltip](./tooltip.md) lists
  every series' value, on hover (anywhere in the plot: the crosshair snaps to
  the nearest label) and on focus.
- Mirrored in RTL: the first label is on the inline-start.

## Custom properties

| Variable                 | Default                                                                                       |
| ------------------------ | --------------------------------------------------------------------------------------------- |
| `--od-line-chart-height` | `16rem` (set by `height`)                                                                     |
| `--od-line-chart-ring`   | `var(--od-color-surface)` — ring around the points; set it to the background behind the chart |
| `--od-line-chart-color`  | set inline per series: the series color                                                       |
| `--od-color-chart-1…6`   | theme palette (see [tokens](../tokens.md))                                                    |
