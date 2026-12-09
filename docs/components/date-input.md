# DateInput

Native date or time picker. Common props, slots and validation: see
[Forms](../forms.md).

## Usage

```vue
<Field label="Start date">
  <DateInput v-model="start" min="2026-01-01" required />
</Field>
<Field label="Meeting">
  <DateInput v-model="meeting" type="datetime-local" />
</Field>
```

```tsx
<DateInput value={start} onChange={setStart} min="2026-01-01" required />
```

```html
<div class="input">
  <div class="input_main"><input class="input_control date-input_control" type="date" min="2026-01-01" /></div>
</div>
```

## Elements

| Class                 | Description                                                       |
| --------------------- | ----------------------------------------------------------------- |
| `.date-input_control` | The `<input>`; its picker indicator is muted and fits both themes |

## Props

| Prop         | Type                                                        | Default  |
| ------------ | ----------------------------------------------------------- | -------- |
| `type`       | `'date' \| 'time' \| 'datetime-local' \| 'month' \| 'week'` | `'date'` |
| `min`, `max` | `string` (native format)                                    |          |

Value: `string` in the native format — `'2026-12-08'`, `'14:30'`,
`'2026-12-08T14:30'`, `'2026-12'`, `'2026-W50'` — or `''` when empty. The
displayed format follows the user's locale.

## Accessibility

A native input, labelled by its Field: each segment is editable with the
keyboard (↑/↓ change it), and the browser's picker opens with its indicator
(or Alt+↓ / Space depending on the browser).
