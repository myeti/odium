# CheckboxInput

A single checkbox with its label, for a yes/no answer. For several choices,
see [Checkboxes](./checkboxes.md). Common props, slots and validation: see
[Forms](../forms.md).

## Usage

```vue
<Field>
  <CheckboxInput v-model="terms" required>
    I accept the <a href="/terms">terms</a>
  </CheckboxInput>
</Field>
<CheckboxInput v-model="newsletter" label="Monthly newsletter" />
```

```tsx
<CheckboxInput value={newsletter} onChange={setNewsletter} label="Monthly newsletter" />
```

```html
<div class="input bare">
  <div class="input_main">
    <label class="checkbox-input">
      <input class="checkbox-input_control" type="checkbox" id="newsletter" />
      <span class="checkbox-input_label">Monthly newsletter</span>
    </label>
  </div>
</div>
```

## Elements

| Class                     | Description                                    |
| ------------------------- | ---------------------------------------------- |
| `.checkbox-input`         | Block — `<label>`, the whole row is clickable  |
| `.checkbox-input_control` | Native checkbox, restyled (`appearance: none`) |
| `.checkbox-input_label`   | Label text                                     |

The checkbox is a 1rem square; checked (and indeterminate) it is filled with
the primary color and shows a checkmark (or a dash). Invalid, its border is
red.

## Props

| Vue             | React           | Type                               | Description                                                     |
| --------------- | --------------- | ---------------------------------- | --------------------------------------------------------------- |
| `label`         | `label`         | Vue: `string` · React: `ReactNode` | Label text                                                      |
| default slot    | `children`      | Vue: slot · React: `ReactNode`     | Richer label, replaces `label`                                  |
| `indeterminate` | `indeterminate` | `boolean`                          | Mixed state (e.g. "select all"); the browser clears it on click |

Value: `boolean`. Native `required` means "must be checked".

## Accessibility

- A native checkbox inside its `<label>`: Space toggles it.
- Inside a Field with a label, both labels name the checkbox; usually the
  Field has only a hint, or no header at all.
- The row is at least 1.5rem high: the pointer target.
- Checked is shown by the checkmark, not only by color.

## Custom properties

| Variable                   | Default                                            |
| -------------------------- | -------------------------------------------------- |
| `--od-checkbox-input-size` | `1.25rem` (also used by Checkboxes and Radioboxes) |
