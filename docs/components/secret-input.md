# SecretInput

Password field with a reveal toggle. Common props, slots and validation: see
[Forms](../forms.md).

## Usage

```vue
<Field label="Password">
  <SecretInput v-model="password" autocomplete="current-password" :schema="z.string().min(12)" required />
</Field>
```

```tsx
<SecretInput value={password} onChange={setPassword} autocomplete="current-password" required />
```

```html
<div class="input">
  <div class="input_main"><input class="input_control secret-input_control" type="password" /></div>
  <button class="input_button" type="button" aria-pressed="false" aria-label="Show password">
    <svg aria-hidden="true">…</svg>
  </button>
</div>
```

## Elements

| Class                   | Description                                    |
| ----------------------- | ---------------------------------------------- |
| `.secret-input_control` | The `<input>` (hides Edge's own reveal button) |
| `.input_button`         | Reveal toggle (shared box element)             |

## Props

| Vue            | React         | Type     | Default           |
| -------------- | ------------- | -------- | ----------------- |
| `reveal-label` | `revealLabel` | `string` | `'Show password'` |

Value: `string`. The input's `type` switches between `password` and `text`.

## Accessibility

- A native `<input>`, labelled by its Field.
- The toggle is a `<button>` in the tab order with a fixed name
  (`revealLabel`) and `aria-pressed` for its state, as recommended for toggle
  buttons.
