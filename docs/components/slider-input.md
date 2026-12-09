# SliderInput

Picks a number on a track, with the current value shown at the end. Common
props, slots and validation: see [Forms](../forms.md).

## Usage

```vue
<Field label="Volume">
  <SliderInput v-model="volume" :max="100" />
</Field>
<Field label="Opacity">
  <SliderInput v-model="opacity" :min="0" :max="1" :step="0.05" />
</Field>
```

```tsx
<SliderInput value={volume} onChange={setVolume} max={100} />
```

```html
<div class="input bare">
  <div class="input_main">
    <div class="slider-input" style="--od-slider-input-fill: 60%">
      <div class="slider-input_track"><div class="slider-input_fill"></div></div>
      <input class="slider-input_control" type="range" id="volume" min="0" max="100" step="1" value="60" />
    </div>
  </div>
  <output class="slider-input_value" for="volume">60</output>
</div>
```

## Elements

| Class                   | Description                                                     |
| ----------------------- | --------------------------------------------------------------- |
| `.slider-input`         | Block — positions the track under the native input              |
| `.slider-input_track`   | Track, inset by half a thumb on each side                       |
| `.slider-input_fill`    | Filled part, from the inline-start edge to the thumb            |
| `.slider-input_control` | Native `<input type="range">`, transparent except for its thumb |
| `.slider-input_value`   | `<output>` showing the value                                    |

The fill grows from the inline-start edge and the native range input already
reverses under `dir="rtl"`, so the slider mirrors with no extra code.

## Props

| Vue          | React        | Type      | Default    | Description          |
| ------------ | ------------ | --------- | ---------- | -------------------- |
| `min`, `max` | `min`, `max` | `number`  | `0`, `100` | Bounds               |
| `step`       | `step`       | `number`  | `1`        | Increment            |
| `show-value` | `showValue`  | `boolean` | `true`     | Shows the `<output>` |

Value: `number`, clamped to the bounds. Shows `min` while unset.

## Accessibility

- A native `<input type="range">`, labelled by its Field: ←/→ (following the
  reading direction), ↑/↓, Page Up/Down, Home/End.
- The whole input height (1.5rem) is the pointer target; the thumb has its own
  focus ring.
- The `<output>` references the input with `for`.

## Custom properties

| Variable                  | Default                     |
| ------------------------- | --------------------------- |
| `--od-slider-input-track` | `var(--od-color-border)`    |
| `--od-slider-input-color` | `var(--od-color-primary)`   |
| `--od-slider-input-fill`  | Set inline by the component |
