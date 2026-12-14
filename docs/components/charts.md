# Charts

Four dependency-free charts, drawn by Odium in SVG + CSS (no charting
library): [ColumnChart](./column-chart.md), [LineChart](./line-chart.md),
[PieChart](./pie-chart.md) and [DonutChart](./donut-chart.md). They share one
data model, one color system and one interaction model, so they read as one
family on a dashboard.

## Data model

Cartesian charts (ColumnChart, LineChart) plot **series** over **labels**:

```ts
labels: string[]                // x categories (months, days, hours…)
series: {
  name: string
  values: (number | null)[]     // one per label; null: no data
  color?: string                // any CSS color, overrides the palette
  tone?: 'main' | 'danger' | 'warn' | 'success' | 'invert'
}[]
```

Radial charts (PieChart, DonutChart) show the parts of a whole:

```ts
items: { label: string; value: number; color?: string }[]
```

Common props, all optional:

| Prop          | Default                                                                                          | Description                                                   |
| ------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------- |
| `format`      | compact on axes (`12.4K`), exact elsewhere (`12,400`) — `Intl.NumberFormat` in the user's locale | `(value: number) => string`, used everywhere a value is shown |
| `legend`      | cartesian: with more than one series · radial: `true`                                            |                                                               |
| `title`       | `'Column chart'`, `'Line chart'`…                                                                | Accessible name, and the caption of the data table            |
| `description` | —                                                                                                | A sentence summarizing the chart (`aria-describedby`)         |

Cartesian charts also take `height` (any CSS length, plot + category axis,
default `16rem`), `grid` (default `true`) and `min` / `max` (default: rounded
outwards to "nice" ticks — 1, 2, 2.5 or 5 × 10ⁿ — with about one tick every
3rem; columns and areas always include the 0 baseline, plain lines zoom on
their range).

## Sizing

- Cartesian charts fill their container's width (measured with a
  `ResizeObserver`; geometry is computed in px, so shapes are never stretched)
  and are `height` high, legend excluded. Category labels are thinned when they
  would overlap.
- Radial charts are `size` wide (default `12rem`, shrinking to fit) and sit
  beside their legend when the chart is at least `26rem` wide (a container
  query), under it otherwise.
- Legends wrap.

## Colors

Series and slices take the theme's categorical palette **in order**:
`--od-color-chart-1` … `--od-color-chart-6` — cyan, violet, lime, magenta,
amber, azure, saturated like instrument displays. The first two are the
Synth gradient's hues, so a two-series chart echoes the default accent. Each theme
has its own steps, validated against its surface: all at least 3:1, neighbors
far apart for color-blind readers (OKLab ΔE ≥ 14 under deuteranopia and
protanopia) and for everyone (≥ 23).

In the dark theme, lines and points glow faintly in their own color, like
traces on a screen (`--od-chart-glow`, `0` in the light theme). Past 6, colors repeat: fold the tail into an "Other"
item or split the chart instead. A color follows its position, so keep an
entity at the same index when filtering, or pin it with `color`.

- `color` takes any CSS color, including tokens
  (`var(--od-color-border-strong)` for a neutral "Other").
- `tone` (cartesian series) uses a style color: `main` (primary), `danger`,
  `warn`, `success`, `invert` (text color). Keep them for values that mean it
  (errors, targets met…).

Text never wears a series color: axes, legends, tooltips and the donut's
center use the text tokens; identity comes from the swatch beside the text.
Every chart has a legend (or a single series, named by the title), so color is
never the only cue.

## Interaction

- **Tooltips** on every data unit, on hover and on keyboard focus: a column, a
  label position (LineChart: a crosshair snaps to the nearest label and the
  tooltip lists every series), a slice. They use the
  [Tooltip](./tooltip.md) in controlled mode, with its data rows
  (`.tooltip_title`, `.tooltip_item`, `.tooltip_swatch`, `.tooltip_label`,
  `.tooltip_value`), placed beside the data so they never cover the pointer.
  Escape closes them.
- The hovered / focused mark stands out; the others dim. Hovering a legend
  entry highlights its series or slice.
- Marks animate in on mount (columns grow, lines draw themselves, pies spin
  in) and morph when the data changes; durations use the motion tokens, so it
  is all instant under `prefers-reduced-motion`.

## Accessibility

- **One tab stop** per chart: the plot (or pie) is focusable, with a visible
  focus ring.
- **Keyboard**: ←/→ move between data units following the reading direction,
  Home / End go to the first / last, ↑/↓ move across series (ColumnChart: to
  the next / previous series at the same label; LineChart: highlight a series;
  Pie / DonutChart: previous / next slice). Escape hides the tooltip.
- The focused data is also announced through a polite live region.
- The chart is `role="img"`, named by `title` and described by `description`,
  **and** a visually hidden `<table>` (caption: the title) holds every value,
  so screen-reader users get the data, not only a summary.
- **RTL**: the SVG is mirrored under `:dir(rtl)`, so categories start on the
  inline-start (and pies turn counter-clockwise); all text is HTML, so it stays
  upright and in reading order.
- Pointer targets are bigger than the marks: a whole label band for columns
  and line positions.

## Shared code

Scales, nice ticks, column / curve / arc geometry, measuring and keyboard
helpers live in `utils/charts.ts` (framework-agnostic); the shared styles are
mixins in `sass/components/_chart.scss` (no CSS output of their own), included
by each chart's file with its block name.
