# Suggestions

Combo list of potential values for the control of the same [Field](./field.md).
It follows the control's value: filters a static `items` list, or calls
`onInput` to fetch them. Picking one sets the control's value.

Works with [StringInput](./string-input.md), [NumberInput](./number-input.md)
and [TagsInput](./tags-input.md) (where picking adds a tag).

## Usage

```vue
<Field label="City">
  <StringInput v-model="city" />
  <Suggestions :items="['Paris', 'Lyon', 'Lille']" />
</Field>

<Field label="Country">
  <StringInput v-model="country" />
  <Suggestions :on-input="(query) => api.countries(query)" />
</Field>
```

```tsx
<Field label="City">
  <StringInput value={city} onChange={setCity} />
  <Suggestions items={['Paris', 'Lyon', 'Lille']} />
</Field>
```

## Elements

| Class                | Description                                 |
| -------------------- | ------------------------------------------- |
| `.suggestions`       | Block — top-layer popover under the control |
| `.suggestions_list`  | `<ul role="listbox">`                       |
| `.suggestions_item`  | `<li role="option">`                        |
| `.suggestions_label` | Option label                                |
| `.suggestions_hint`  | Option hint                                 |

## Modifiers

| Class     | Applies to          | Description              |
| --------- | ------------------- | ------------------------ |
| `.active` | `.suggestions_item` | Keyboard-selected option |

## Props

| Prop       | Type                                               | Default | Description                                                   |
| ---------- | -------------------------------------------------- | ------- | ------------------------------------------------------------- |
| `items`    | `Option[]`                                         |         | Static list, filtered by label (contains, case-insensitive)   |
| `onInput`  | `(query: string) => Option[] \| Promise<Option[]>` |         | Fetches the list for the current query (not filtered further) |
| `limit`    | `number`                                           | `8`     | Maximum number of options                                     |
| `minChars` | `number`                                           | `0`     | Minimum query length                                          |
| `debounce` | `number` (ms)                                      | `150`   | Delay before calling `onInput`                                |

`Option` is a string or `{ label, value, hint? }`.

## Accessibility

ARIA combobox pattern: the control's input gets `role="combobox"`,
`aria-expanded`, `aria-controls` and `aria-activedescendant`; the focus stays in
the input.

| Key    | Action                            |
| ------ | --------------------------------- |
| ↓ / ↑  | Open the list, move the selection |
| Enter  | Pick the selected option          |
| Escape | Close the list                    |
| Typing | Filters / fetches                 |

The listbox is labelled by the Field label.

## Custom properties

| Variable                      | Default |
| ----------------------------- | ------- |
| `--od-suggestions-max-height` | `16rem` |
