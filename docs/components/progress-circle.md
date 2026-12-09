# ProgressCircle

A circular progress indicator: an SVG ring filled clockwise from the top, the
value (or any content) in the middle. The arc animates when the value
changes. Without a value, it's indeterminate: a quarter arc spins.

## Usage

```vue
<ProgressCircle :value="40" aria-label="Sync" />
<ProgressCircle :value="5" :max="8" value-text="5/8" size="large" aria-label="Tasks done" />
<ProgressCircle :value="100" success size="large" aria-label="Setup"><CheckIcon /></ProgressCircle>
<ProgressCircle size="small" aria-label="Loading" />
```

```tsx
<ProgressCircle value={40} aria-label="Sync" />
<ProgressCircle value={100} success size="large" aria-label="Setup"><CheckIcon /></ProgressCircle>
```

```html
<div
  class="progress-circle"
  role="progressbar"
  aria-valuemin="0"
  aria-valuemax="100"
  aria-valuenow="40"
  aria-valuetext="40%"
  aria-label="Sync"
>
  <svg class="progress-circle_svg" viewBox="0 0 36 36" aria-hidden="true">
    <circle class="progress-circle_track" cx="18" cy="18" r="16" />
    <circle class="progress-circle_arc" cx="18" cy="18" r="16" pathLength="100" style="stroke-dashoffset: 60" />
  </svg>
  <span class="progress-circle_value">40%</span>
</div>
```

## Elements

| Class                    | Description                                                           |
| ------------------------ | --------------------------------------------------------------------- |
| `.progress-circle`       | Block — `<div role="progressbar">`                                    |
| `.progress-circle_svg`   | The ring (decorative), rotated to start at the top                    |
| `.progress-circle_track` | Full circle, a tint of the tone                                       |
| `.progress-circle_arc`   | The value: `pathLength="100"`, `stroke-dashoffset` = 100 − percentage |
| `.progress-circle_value` | Centered text: the percentage, `valueText`, or the default slot       |

## Modifiers

| Class            | Kind  | Description                                   |
| ---------------- | ----- | --------------------------------------------- |
| (none), `.main`  | style | Accent color                                  |
| `.success`       | style | Green                                         |
| `.warn`          | style | Orange                                        |
| `.danger`        | style | Red                                           |
| `.small`         | size  | `2.5rem`, tiny text                           |
| (none)           | size  | `4rem`                                        |
| `.large`         | size  | `6rem`, large text                            |
| `.indeterminate` | state | Set when there's no value: a spinning quarter |

## Props

| Vue                                 | React       | Type                             | Default                                      |
| ----------------------------------- | ----------- | -------------------------------- | -------------------------------------------- |
| `value`                             | `value`     | `number \| null`                 | `null` — indeterminate; clamped to `0`–`max` |
| `max`                               | `max`       | `number`                         | `100`                                        |
| `value-text` / `valueText`          | `valueText` | `string`                         | Replaces the percentage, shown and announced |
| `size`                              | `size`      | `'small' \| 'medium' \| 'large'` | `'medium'`                                   |
| `main`, `success`, `warn`, `danger` | same        | `boolean`                        | Style                                        |
| default slot                        | `children`  |                                  | Replaces the value text (e.g. an icon)       |

Other attributes (`aria-label`, `aria-labelledby`…) go to the root element.

## Accessibility

- `role="progressbar"` with `aria-valuemin`, `aria-valuemax`, `aria-valuenow`
  and `aria-valuetext`; indeterminate: no `aria-valuenow`. Children of a
  progressbar are presentational: the visible text isn't read separately.
- Has no visible label: always name it with `aria-label` or
  `aria-labelledby`.
- Fills clockwise like a clock, so it's not mirrored in RTL.
- `prefers-reduced-motion: reduce`: the arc jumps to the value, and the
  indeterminate spin becomes a pulse.

## Custom properties

| Variable                    | Default                                              |
| --------------------------- | ---------------------------------------------------- |
| `--od-progress-circle-size` | `4rem`; `2.5rem` with `.small`, `6rem` with `.large` |
| `--od-tone`                 | set by the style modifiers, on the block             |
