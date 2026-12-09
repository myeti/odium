# StringInput

Single-line text. Works with [Suggestions](./suggestions.md). Common props,
slots and validation: see [Forms](../forms.md).

## Usage

```vue
<Field label="Email">
  <StringInput v-model="email" type="email" :icon="AtIcon" :schema="z.email()" required />
</Field>
<Field label="Website">
  <StringInput v-model="site">
    <template #left>https://</template>
  </StringInput>
</Field>
```

```tsx
<StringInput value={email} onChange={setEmail} type="email" icon={<AtIcon />} schema={z.email()} required />
<StringInput left="https://" />
```

```html
<div class="input">
  <span class="input_icon">…</span>
  <div class="input_main"><input class="input_control" type="email" /></div>
</div>
```

## Elements

Uses the shared `.input` box only.

## Props

| Prop   | Type                                              | Default  |
| ------ | ------------------------------------------------- | -------- |
| `type` | `'text' \| 'email' \| 'url' \| 'tel' \| 'search'` | `'text'` |

Value: `string`.

## Accessibility

A native `<input>`, labelled by its Field. With Suggestions, it becomes a combobox.
