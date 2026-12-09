# ProgressBar

A horizontal progress indicator: a label and the value (as a percentage) over a
track. The fill grows from the inline-start — right to left in RTL — with a
transition. Without a value, it's indeterminate: a stripe slides along the
track.

## Usage

```vue
<ProgressBar :value="upload" label="Uploading report.pdf" show-value />
<ProgressBar :value="3" :max="8" label="Files processed" show-value value-text="3 of 8" success />
<ProgressBar :value="98" label="Disk space" show-value danger small />
<ProgressBar label="Preparing export…" />
<ProgressBar :value="70" aria-label="Onboarding progress" />
```

```tsx
<ProgressBar value={upload} label="Uploading report.pdf" showValue />
<ProgressBar label="Preparing export…" />
```

```html
<div
  class="progress-bar"
  role="progressbar"
  aria-valuemin="0"
  aria-valuemax="100"
  aria-valuenow="45"
  aria-valuetext="45%"
  aria-labelledby="pb-1"
>
  <div class="progress-bar_header">
    <span class="progress-bar_label" id="pb-1">Uploading report.pdf</span>
    <span class="progress-bar_value">45%</span>
  </div>
  <div class="progress-bar_track">
    <div class="progress-bar_fill" style="inline-size: 45%"></div>
  </div>
</div>
```

## Elements

| Class                  | Description                                            |
| ---------------------- | ------------------------------------------------------ |
| `.progress-bar`        | Block — `<div role="progressbar">`                     |
| `.progress-bar_header` | Label and value row; shown with a label or `showValue` |
| `.progress-bar_label`  | Label (truncated), names the progressbar               |
| `.progress-bar_value`  | The value, on the inline-end                           |
| `.progress-bar_track`  | The track, a tint of the tone                          |
| `.progress-bar_fill`   | The fill; its `inline-size` is set inline              |

## Modifiers

| Class            | Kind  | Description                                 |
| ---------------- | ----- | ------------------------------------------- |
| (none), `.main`  | style | Accent color                                |
| `.success`       | style | Green                                       |
| `.warn`          | style | Orange                                      |
| `.danger`        | style | Red                                         |
| `.small`         | size  | `0.25rem` track, smaller text               |
| `.indeterminate` | state | Set when there's no value: a sliding stripe |

## Props

| Vue                                 | React       | Type             | Default                                                   |
| ----------------------------------- | ----------- | ---------------- | --------------------------------------------------------- |
| `value`                             | `value`     | `number \| null` | `null` — indeterminate; clamped to `0`–`max`              |
| `max`                               | `max`       | `number`         | `100`                                                     |
| `label`                             | `label`     | `string`         | Visible label and accessible name                         |
| `show-value` / `showValue`          | `showValue` | `boolean`        | Shows the value as a percentage (in the user's locale)    |
| `value-text` / `valueText`          | `valueText` | `string`         | Replaces the percentage, shown and announced (`"3 of 8"`) |
| `main`, `success`, `warn`, `danger` | same        | `boolean`        | Style                                                     |
| `small`                             | `small`     | `boolean`        |                                                           |

Other attributes (`aria-label`, `aria-describedby`…) go to the root element.

## Accessibility

- `role="progressbar"` with `aria-valuemin` (`0`), `aria-valuemax` (`max`),
  `aria-valuenow` and `aria-valuetext` (the percentage or `valueText`, so
  screen readers don't read raw numbers). Indeterminate: no `aria-valuenow`.
- Named by the visible label (`aria-labelledby`); without one, pass an
  `aria-label`.
- The fill's color has at least 3:1 contrast against the surfaces in every
  tone; the value is also given as text when shown.
- `prefers-reduced-motion: reduce`: the fill jumps to the value, and the
  indeterminate stripe becomes a full-width pulse.

## Custom properties

| Variable                   | Default                                  |
| -------------------------- | ---------------------------------------- |
| `--od-progress-bar-height` | `0.5rem`; `0.25rem` with `.small`        |
| `--od-tone`                | set by the style modifiers, on the block |
