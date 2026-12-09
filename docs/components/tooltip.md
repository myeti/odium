# Tooltip

A short description shown next to an element on hover and keyboard focus. A
top-layer popover — never clipped by `overflow` — placed on the requested
side, flipped when there's no room and kept inside the viewport.

Two modes:

- **Wrapping** (default): wraps a trigger and handles hover / focus itself.
- **Controlled**: attaches to a `target` element, shown with `open` — for
  elements that can't be wrapped, like chart data points.

## Usage

```vue
<Tooltip text="Copy to clipboard">
  <Button soft aria-label="Copy" :icon-left="CopyIcon" />
</Tooltip>

<Tooltip placement="end">
  <Button>Details</Button>
  <template #content>
    <div class="tooltip_title">Revenue</div>
    <div class="tooltip_item">
      <span class="tooltip_swatch" style="--od-tooltip-swatch: var(--od-color-chart-1)" />
      <span class="tooltip_label">2026</span>
      <span class="tooltip_value">€12,400</span>
    </div>
  </template>
</Tooltip>

<!-- controlled -->
<Tooltip :target="el" :open="hovered" text="…" />
```

```tsx
<Tooltip text="Copy to clipboard">
  <Button soft aria-label="Copy" iconLeft={<CopyIcon />} />
</Tooltip>
<Tooltip target={el} open={hovered} content={<RichContent />} />
```

```html
<span class="tooltip_trigger">
  <button aria-describedby="tip">…</button>
</span>
<div id="tip" class="tooltip" role="tooltip" popover="manual">Copy to clipboard</div>
```

## Elements

| Class              | Description                               |
| ------------------ | ----------------------------------------- |
| `.tooltip_trigger` | Wrapper of the trigger (wrapping mode)    |
| `.tooltip`         | Block — the popover (`role="tooltip"`)    |
| `.tooltip_title`   | Bold first line                           |
| `.tooltip_item`    | Data row: swatch, label, value            |
| `.tooltip_swatch`  | Color square (`--od-tooltip-swatch`)      |
| `.tooltip_label`   | Muted label                               |
| `.tooltip_value`   | Value, on the inline-end, tabular numbers |

## Props

| Vue / React                | Type                                    | Default    | Description                                  |
| -------------------------- | --------------------------------------- | ---------- | -------------------------------------------- |
| `text`                     | `string`                                |            | Plain content                                |
| `content` slot / `content` | `ReactNode`                             |            | Rich content, replaces `text`                |
| `placement`                | `'top' \| 'bottom' \| 'start' \| 'end'` | `'top'`    | `start` / `end` follow the reading direction |
| `align`                    | `'start' \| 'center' \| 'end'`          | `'center'` | Along the other axis                         |
| `delay`                    | `number` (ms)                           | `200`      | Before showing on hover (focus is immediate) |
| `target`                   | `HTMLElement \| null`                   |            | Controlled mode: the element to attach to    |
| `open`                     | `boolean`                               | `false`    | Controlled mode: shown                       |

## Accessibility

- The trigger gets `aria-describedby` pointing to the tooltip (added to any
  existing value).
- WCAG 1.4.13: shown on keyboard focus as well as hover; hoverable (moving the
  pointer onto it keeps it open); dismissible with Escape.
- Keep tooltips supplementary: their content must not be the only way to get
  essential information.

## Custom properties

| Variable                 | Default |
| ------------------------ | ------- |
| `--od-tooltip-max-width` | `20rem` |
