# NumberInput

Numeric field with an optional −/+ stepper. Works with
[Suggestions](./suggestions.md). Common props, slots and validation: see
[Forms](../forms.md).

## Usage

```vue
<Field label="Quantity">
  <NumberInput v-model="quantity" :min="1" :max="99" required />
</Field>
<Field label="Price">
  <NumberInput v-model="price" :step="0.01" :stepper="false">
    <template #right>€</template>
  </NumberInput>
</Field>
```

```tsx
<NumberInput value={quantity} onChange={setQuantity} min={1} max={99} required />
```

```html
<div class="input">
  <div class="input_main">
    <input class="input_control number-input_control" type="number" inputmode="decimal" min="1" max="99" step="1" />
  </div>
  <button class="input_button" type="button" tabindex="-1" aria-label="Decrease">
    <svg aria-hidden="true">…</svg>
  </button>
  <button class="input_button" type="button" tabindex="-1" aria-label="Increase">
    <svg aria-hidden="true">…</svg>
  </button>
</div>
```

## Elements

| Class                   | Description                                                          |
| ----------------------- | -------------------------------------------------------------------- |
| `.number-input_control` | The `<input>`, native spinners hidden                                |
| `.number-input_stepper` | −/+ segment at the edge, after the `right` slot, separated by a rule |
| `.input_button`         | Stepper buttons (shared box element)                                 |

## Props

| Vue               | React            | Type      | Default      | Description                             |
| ----------------- | ---------------- | --------- | ------------ | --------------------------------------- |
| `min`, `max`      | `min`, `max`     | `number`  |              | Bounds                                  |
| `step`            | `step`           | `number`  | `1`          | Increment of the stepper and arrow keys |
| `stepper`         | `stepper`        | `boolean` | `true`       | Shows the −/+ buttons                   |
| `decrement-label` | `decrementLabel` | `string`  | `'Decrease'` | Accessible name of −                    |
| `increment-label` | `incrementLabel` | `string`  | `'Increase'` | Accessible name of +                    |

Value: `number | null` — `null` when empty.

## Accessibility

- A native `<input type="number">`, labelled by its Field; ↑/↓ step the value.
- The stepper buttons are out of the tab order (the arrow keys do the same) and
  are disabled at the bounds.
- With Suggestions, the input becomes a combobox (↑/↓ then move in the list).
