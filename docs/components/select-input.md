# SelectInput

Native `<select>` with a custom arrow. Common props, slots and validation: see
[Forms](../forms.md).

## Usage

```vue
<Field label="Country">
  <SelectInput v-model="country" :options="countries" placeholder="Choose a country" required />
</Field>
<Field label="Priority">
  <SelectInput v-model="priority" :options="[{ label: 'Low', value: 1 }, { label: 'High', value: 2 }]" />
</Field>
```

```tsx
<SelectInput value={country} onChange={setCountry} options={countries} placeholder="Choose a country" required />
```

```html
<div class="input">
  <div class="input_main">
    <select class="input_control select-input_control" required>
      <option value="" disabled hidden selected>Choose a country</option>
      <option value="fr">France</option>
    </select>
  </div>
  <span class="select-input_arrow"><svg aria-hidden="true">…</svg></span>
</div>
```

## Elements

| Class                   | Description                                          |
| ----------------------- | ---------------------------------------------------- |
| `.select-input_control` | The `<select>`, without its native arrow             |
| `.select-input_arrow`   | Arrow; ignores the pointer so clicks open the select |

## Props

| Vue           | React         | Type                                         | Description                        |
| ------------- | ------------- | -------------------------------------------- | ---------------------------------- |
| `options`     | `options`     | `Array<V \| { label, value: V, disabled? }>` | Required. `V` = `string \| number` |
| `placeholder` | `placeholder` | `string`                                     | Shown while the value is `null`    |
| slot `arrow`  | `arrow`       | Vue: slot · React: `ReactNode`               | Replaces the chevron               |

Value: `V | null`. A plain option is its own label.

While the value is `null`, an empty, hidden first option is selected (showing
the placeholder if any), so native `required` applies. Options submit
`String(value)` with a form; the component maps the selection back to the
original value (number or string) by position.

## Accessibility

A native `<select>`, labelled by its Field, with the platform's keyboard
behavior and picker. The arrow is decorative.
