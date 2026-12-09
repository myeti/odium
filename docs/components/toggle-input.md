# ToggleInput

Segmented control: a row of joined buttons, one selected — or several with
`multiple`. Built on native radios (or checkboxes), visually hidden. Common
props, slots and validation: see [Forms](../forms.md).

## Usage

```vue
<Field label="Period">
  <ToggleInput v-model="period" :options="[{ label: 'Day', value: 'day' }, { label: 'Week', value: 'week' }]" />
</Field>
<Field label="Days">
  <ToggleInput v-model="days" multiple :options="['Mon', 'Tue', 'Wed']" />
</Field>
```

```tsx
<ToggleInput value={period} onChange={setPeriod} options={[{ label: 'Day', value: 'day' }, { label: 'Week', value: 'week' }]} />
<ToggleInput multiple value={days} onChange={setDays} options={['Mon', 'Tue', 'Wed']} />
```

```html
<div class="input bare">
  <div class="input_main">
    <div class="toggle-input" role="radiogroup" aria-labelledby="period-label">
      <label class="toggle-input_option">
        <input class="toggle-input_control" type="radio" name="period" value="day" />
        <span class="toggle-input_label">Day</span>
      </label>
      …
    </div>
  </div>
</div>
```

## Elements

| Class                   | Description                                               |
| ----------------------- | --------------------------------------------------------- |
| `.toggle-input`         | Block — the segmented group (`radiogroup` / `group`)      |
| `.toggle-input_option`  | A segment (`<label>`); selected when its input is checked |
| `.toggle-input_control` | Visually hidden radio / checkbox                          |
| `.toggle-input_label`   | Segment text                                              |

## Modifiers

| Class       | Applies to             | Description                   |
| ----------- | ---------------------- | ----------------------------- |
| `.stretch`  | `.toggle-input`        | Segments share the full width |
| `.disabled` | `.toggle-input_option` | Disabled option               |

## Props

| Prop       | Type                                      | Default | Description                    |
| ---------- | ----------------------------------------- | ------- | ------------------------------ |
| `options`  | `(V \| { label, value: V, disabled? })[]` |         | A plain value is its own label |
| `multiple` | `boolean`                                 | `false` | Several selected; not reactive |
| `stretch`  | `boolean`                                 | `false` | Full width                     |
| `name`     | `string`                                  | the id  | Native input name              |

Value: `V | null`, or `V[]` with `multiple`. String and number values are
submitted as is; others as their index.

## Accessibility

- Single: a `radiogroup` of native radios — Tab enters the group, ←/→ move and
  select, following the reading direction. `required` is native.
- `multiple`: a `group` of native checkboxes — Tab moves between them, Space
  toggles. `required` is handled by the control.
- The group is named by the Field label; the focused segment shows a focus ring.
- The selected segment uses the primary color with surface-colored text (AA in
  both themes).

## Custom properties

| Variable                           | Default                   |
| ---------------------------------- | ------------------------- |
| `--od-toggle-input-selected-bg`    | `var(--od-color-primary)` |
| `--od-toggle-input-selected-color` | `var(--od-color-surface)` |
