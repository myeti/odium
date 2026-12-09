# RangeInput

Picks an interval `[from, to]` with two thumbs on one track. Same look as
[SliderInput](./slider-input.md). Common props, slots and validation: see
[Forms](../forms.md).

## Usage

```vue
<Field label="Price">
  <RangeInput v-model="price" :max="1000" :step="50" />
</Field>
```

```tsx
<RangeInput value={price} onChange={setPrice} max={1000} step={50} />
```

```html
<div class="input bare">
  <div class="input_main">
    <div
      class="range-input"
      role="group"
      id="price"
      aria-labelledby="price-label"
      style="--od-range-input-from: 20%; --od-range-input-to: 80%"
    >
      <div class="range-input_track"><div class="range-input_fill"></div></div>
      <input class="range-input_control" type="range" min="0" max="1000" step="50" value="200" aria-label="Minimum" />
      <input class="range-input_control" type="range" min="0" max="1000" step="50" value="800" aria-label="Maximum" />
    </div>
  </div>
  <output class="range-input_value" for="price">200 – 800</output>
</div>
```

## Elements

| Class                  | Description                                                     |
| ---------------------- | --------------------------------------------------------------- |
| `.range-input`         | Block — `role="group"`                                          |
| `.range-input_track`   | Track                                                           |
| `.range-input_fill`    | Filled part between the two thumbs                              |
| `.range-input_control` | The two native range inputs; only their thumbs take the pointer |
| `.range-input_value`   | `<output>` showing `from – to`                                  |

## Modifiers

| Class    | Applies to             | Description                                                                                |
| -------- | ---------------------- | ------------------------------------------------------------------------------------------ |
| `.front` | `.range-input_control` | On the `from` input past the middle, so that overlapping thumbs can always be pulled apart |

## Props

| Vue          | React        | Type      | Default     | Description                         |
| ------------ | ------------ | --------- | ----------- | ----------------------------------- |
| `min`, `max` | `min`, `max` | `number`  | `0`, `100`  | Bounds                              |
| `step`       | `step`       | `number`  | `1`         | Increment                           |
| `show-value` | `showValue`  | `boolean` | `true`      | Shows the `<output>`                |
| `name`       | `name`       | `string`  |             | Native `name` of both inputs        |
| `from-label` | `fromLabel`  | `string`  | `'Minimum'` | Accessible name of the first thumb  |
| `to-label`   | `toLabel`    | `string`  | `'Maximum'` | Accessible name of the second thumb |

Value: `[number, number]`, with `from <= to` (the moved thumb stops at the
other one). Shows `[min, max]` while unset.

## Accessibility

- A group named by its Field (`aria-labelledby`), containing two native range
  inputs with their own accessible names; each one is operated like a
  [SliderInput](./slider-input.md).
- The fill uses `inset-inline-start`, so it mirrors under `dir="rtl"` like the
  native inputs.

## Custom properties

| Variable                                       | Default                     |
| ---------------------------------------------- | --------------------------- |
| `--od-slider-input-track`                      | `var(--od-color-border)`    |
| `--od-slider-input-color`                      | `var(--od-color-primary)`   |
| `--od-range-input-from`, `--od-range-input-to` | Set inline by the component |
