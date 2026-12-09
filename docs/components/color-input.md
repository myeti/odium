# ColorInput

A color field: the native color picker, drawn as a swatch at the start of the
box, and a hex text input next to it, kept in sync. Optional preset swatches
below the box. Common props, slots and validation: see [Forms](../forms.md).

## Usage

```vue
<Field label="Brand color">
  <ColorInput v-model="brand" name="brand" required />
</Field>
<Field label="Accent">
  <ColorInput v-model="accent" :swatches="['#98a6ff', { value: '#3ccf8e', label: 'Green' }]" />
</Field>
```

```tsx
<ColorInput value={brand} onChange={setBrand} name="brand" swatches={['#98a6ff', '#3ccf8e']} />
```

```html
<div class="color-input">
  <div class="input">
    <div class="input_main">
      <input class="color-input_picker" type="color" value="#98a6ff" aria-label="Pick a color" />
      <input
        class="input_control color-input_control"
        type="text"
        id="brand"
        name="brand"
        value="#98a6ff"
        maxlength="7"
        pattern="#?([0-9a-fA-F]{3}){1,2}"
        spellcheck="false"
        autocomplete="off"
      />
    </div>
  </div>
  <div class="color-input_swatches" role="radiogroup" aria-label="Preset colors">
    <button
      class="color-input_swatch"
      type="button"
      role="radio"
      aria-checked="true"
      aria-label="#98a6ff"
      tabindex="0"
      style="background-color: #98a6ff"
    ></button>
    <button
      class="color-input_swatch"
      type="button"
      role="radio"
      aria-checked="false"
      aria-label="Green"
      tabindex="-1"
      style="background-color: #3ccf8e"
    ></button>
  </div>
</div>
```

## Elements

| Class                   | Description                                             |
| ----------------------- | ------------------------------------------------------- |
| `.color-input`          | Block — wraps the `.input` box and the swatches         |
| `.color-input_picker`   | Native `<input type="color">`, reduced to its swatch    |
| `.color-input_control`  | The hex text input (monospace): the control             |
| `.color-input_swatches` | Preset colors (`radiogroup`)                            |
| `.color-input_swatch`   | A preset (`role="radio"`); the selected one gets a ring |

## Props

| Vue              | React           | Type                                      | Default           | Description                                                                                  |
| ---------------- | --------------- | ----------------------------------------- | ----------------- | -------------------------------------------------------------------------------------------- |
| `swatches`       | `swatches`      | `(string \| { value: string, label? })[]` |                   | Presets (`#rgb` or `#rrggbb`; invalid ones are dropped). The label defaults to the hex value |
| `picker-label`   | `pickerLabel`   | `string`                                  | `'Pick a color'`  | Accessible name of the native picker                                                         |
| `swatches-label` | `swatchesLabel` | `string`                                  | `'Preset colors'` | Accessible name of the swatch group                                                          |

Value: `string` — lowercase `#rrggbb`, or `''` when empty (the picker then
shows black).

The text input accepts `#rgb` and `#rrggbb`, with or without `#`, in any case.
While typing, a valid color updates the value right away without rewriting
the text; on commit (blur / Enter), the text is normalized to `#rrggbb`, or
reverted to the current value if it isn't a color.

Unlike the other controls, `class` and `style` go on the `.color-input`
wrapper (the box and the swatches), not on the `.input` box. The `main` slot
replaces both the picker and the text input.

## Accessibility

- The hex text input is the control: labelled by the Field (`for`), described
  by the hint and error, and carrying the validity and the form value.
- The native picker is a separate button named by `pickerLabel`, with the
  platform's color dialog.
- Swatches follow the ARIA radio group pattern: one tab stop (the selected
  swatch), ←/→ (following the reading direction), ↑/↓, Home and End move and
  select. Each is named by its label; the selection is shown by a ring, not
  only by color.

## Custom properties

| Variable                       | Default  |
| ------------------------------ | -------- |
| `--od-color-input-swatch-size` | `1.5rem` |
