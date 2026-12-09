# Field

Label, hint and error around a control. It gives the control its id and
describedby, shows its validation message, and turns red when it is invalid.
See [Forms](../forms.md).

## Usage

```vue
<Field label="Email" hint="Work address">
  <StringInput type="email" required />
</Field>

<!-- custom control: the id is provided as slot data -->
<Field label="Color" v-slot="{ id, describedby }">
  <input :id="id" type="color" :aria-describedby="describedby" />
</Field>
```

```tsx
<Field label="Email" hint="Work address">
  <StringInput type="email" required />
</Field>

<Field label="Color">{({ id, describedby }) => <input id={id} type="color" aria-describedby={describedby} />}</Field>
```

```html
<div class="field">
  <div class="field_header">
    <label class="field_label" for="email" id="email-label">Email</label>
    <span class="field_hint" id="email-hint">Work address</span>
  </div>
  <div class="field_body">…</div>
  <p class="field_error" id="email-error" aria-live="polite"></p>
</div>
```

One control per Field: the Field gives its id to the control inside it.

## Elements

| Class           | Description                                         |
| --------------- | --------------------------------------------------- |
| `.field`        | Block                                               |
| `.field_header` | Label + hint row                                    |
| `.field_label`  | `<label>`; gets ` *` when the control is required   |
| `.field_hint`   | Hint, on the inline-end edge of the label's line    |
| `.field_body`   | The control (and its Suggestions)                   |
| `.field_error`  | Error message, under the control; hidden when empty |

## Modifiers

| Class      | Applies to | Description                                                      |
| ---------- | ---------- | ---------------------------------------------------------------- |
| `.inline`  | `.field`   | Label column + control column (from `tablet`)                    |
| `.invalid` | `.field`   | Error shown (also when the control `:user-invalid` / `.invalid`) |

## Props

| Prop     | Type      | Description                                    |
| -------- | --------- | ---------------------------------------------- |
| `label`  | `string`  | Without it, give the control an `aria-label`   |
| `id`     | `string`  | Control id; generated when omitted             |
| `hint`   | `string`  |                                                |
| `error`  | `string`  | Always shown, overrides the validation message |
| `inline` | `boolean` | Label and control side by side                 |

Slot data (Vue) / children function (React): `{ id, labelId, describedby, invalid }`.

## Accessibility

- The label targets the control; group controls use `aria-labelledby` instead.
- `describedby` covers the hint and the error; the error is a polite live region.
- The required asterisk is silent (`content: ' *' / ''`).

## Custom properties

| Variable                 | Default |
| ------------------------ | ------- |
| `--od-field-label-width` | `12rem` |
