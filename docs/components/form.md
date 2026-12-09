# Form

Not a component: use a native `<form>`. Odium's controls validate when it is
submitted — every error is shown, the first invalid control takes the focus,
and `submit` only fires when everything is valid. See
[Forms › Validation](../forms.md#validation).

The `.form` class lays the form out: a column with a gap between its children.

## Usage

```vue
<!-- save(event) { const data = new FormData(event.target) … } -->
<form class="form" @submit.prevent="save">
  <Field label="Name"><StringInput name="name" required /></Field>
  <button type="submit">Save</button>
</form>
```

```tsx
<form
  className="form"
  onSubmit={(event) => {
    event.preventDefault()
    save(Object.fromEntries(new FormData(event.currentTarget)))
  }}
>
  …
</form>
```

## Elements

| Class   | Description                          |
| ------- | ------------------------------------ |
| `.form` | Block — `<form>`: column, with a gap |

Don't add `novalidate`: it turns off the validation on submit.

## Custom properties

| Variable        | Default             |
| --------------- | ------------------- |
| `--od-form-gap` | `var(--od-space-l)` |
