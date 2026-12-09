# StatCard

A KPI tile: a label (and icon), a big value, a delta with a trend arrow, and an
optional sparkline. Same surface as a [Panel](./panel.md). When the card is
wide enough (container query, `20rem`), the sparkline moves beside the value.

## Usage

```vue
<StatCard
  label="Revenue"
  value="$48,210"
  :delta="12.4"
  caption="vs last month"
  :icon="DollarIcon"
  main
  :trend="[12, 18, 15, 22, 28]"
/>
<StatCard label="Response time" value="182 ms" :delta="-8" invert-trend :icon="ClockIcon" />
<StatCard label="Error rate" value="0.42%" delta="+0.1 pt" invert-trend danger />
```

```tsx
<StatCard
  label="Revenue"
  value="$48,210"
  delta={12.4}
  caption="vs last month"
  icon={<DollarIcon />}
  main
  trend={[12, 18, 15, 22, 28]}
/>
```

```html
<div class="stat-card main">
  <div class="stat-card_header">
    <p class="stat-card_label">Revenue</p>
    <span class="stat-card_icon"><svg aria-hidden="true">…</svg></span>
  </div>
  <div class="stat-card_body">
    <div class="stat-card_figures">
      <p class="stat-card_value">$48,210</p>
      <p class="stat-card_footer">
        <span class="stat-card_delta success"><svg aria-hidden="true">…</svg>+12.4%</span>
        <span class="stat-card_caption">vs last month</span>
      </p>
    </div>
    <svg class="stat-card_sparkline" viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden="true">
      <polygon class="stat-card_area" points="…" />
      <polyline class="stat-card_line" points="…" />
    </svg>
  </div>
</div>
```

## Elements

| Class                                | Description                                                       |
| ------------------------------------ | ----------------------------------------------------------------- |
| `.stat-card`                         | Block — `<div>`, a size container                                 |
| `.stat-card_header`                  | Label and icon                                                    |
| `.stat-card_label`                   | Label                                                             |
| `.stat-card_icon`                    | Icon on a tinted square, in the card's tone                       |
| `.stat-card_body`                    | Figures and sparkline (side by side when wide)                    |
| `.stat-card_figures`                 | Value and footer                                                  |
| `.stat-card_value`                   | The value, large, tabular digits                                  |
| `.stat-card_footer`                  | Delta and caption                                                 |
| `.stat-card_delta`                   | Arrow + delta, a soft tone: success, danger, or neutral when flat |
| `.stat-card_caption`                 | Text after the delta                                              |
| `.stat-card_sparkline`               | Decorative `<svg>` in the card's tone                             |
| `.stat-card_line`, `.stat-card_area` | Its line and the faint area under it                              |

## Modifiers

| Class                                              | Applies to         | Description                                                                             |
| -------------------------------------------------- | ------------------ | --------------------------------------------------------------------------------------- |
| `.main`, `.danger`, `.warn`, `.success`, `.invert` | `.stat-card`       | Tone of the icon and sparkline ([tones](../../sass/tools/_tones.scss)); grey by default |
| `.success`, `.danger`                              | `.stat-card_delta` | Good / bad trend (set by the component)                                                 |

## Props

| Vue slot / prop                               | React prop    | Type                                            | Description                                                                                                              |
| --------------------------------------------- | ------------- | ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `label`                                       | `label`       | `string`                                        | Required                                                                                                                 |
| `value`                                       | `value`       | Vue: `string \| number` · React: `ReactNode`    | Required, shown as is (format it yourself)                                                                               |
| `delta`                                       | `delta`       | `number \| string`                              | A number is a percentage: `12.4` → "+12.4%", `-3` → "−3%". A string is shown as is; its leading sign gives the direction |
| `direction`                                   | `direction`   | `'up' \| 'down' \| 'flat'`                      | Overrides the direction read from `delta`                                                                                |
| `invert-trend`                                | `invertTrend` | `boolean`                                       | Down is good (costs, latency, churn): down → success, up → danger                                                        |
| `caption`                                     | `caption`     | `string`                                        | After the delta ("vs last month")                                                                                        |
| `trend`                                       | `trend`       | `number[]`                                      | Sparkline values (2 or more)                                                                                             |
| `icon` / slot `icon`                          | `icon`        | Vue: `string \| Component` · React: `ReactNode` | A string is an image URL                                                                                                 |
| `main`, `danger`, `warn`, `success`, `invert` | same          | `boolean`                                       | Tone                                                                                                                     |
| default slot                                  | `children`    |                                                 | Extra content at the bottom                                                                                              |

## Accessibility

- The direction is never conveyed by color alone: the delta has an arrow and a
  sign (+ / −).
- The sparkline and the icon are decorative (`aria-hidden`): the value and the
  delta carry the information. Give the trend in text if it matters.
- Tone colors on their tinted backgrounds meet AA in both themes.

## Custom properties

| Variable                 | Default                                                                   |
| ------------------------ | ------------------------------------------------------------------------- |
| `--od-stat-card-bg`      | `var(--od-color-surface)`                                                 |
| `--od-stat-card-shadow`  | `var(--od-shadow-m)`                                                      |
| `--od-stat-card-padding` | `var(--od-space-m)`                                                       |
| `--od-stat-card-tone`    | the tone (`--od-tone`), set by the style modifiers — override on the card |
