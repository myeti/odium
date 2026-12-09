# TextInput

Multi-line text in a `<textarea>` that grows with its content. Common props,
slots and validation: see [Forms](../forms.md).

## Usage

```vue
<Field label="Message">
  <TextInput v-model="message" :rows="3" :max-rows="10" />
</Field>
```

```tsx
<TextInput value={message} onChange={setMessage} rows={3} maxRows={10} />
```

```html
<div class="input">
  <div class="input_main">
    <textarea
      class="input_control text-input_control"
      style="--od-text-input-rows: 3; --od-text-input-max-rows: 10"
    ></textarea>
  </div>
</div>
```

## Elements

| Class                 | Description                                             |
| --------------------- | ------------------------------------------------------- |
| `.text-input_control` | The `<textarea>`; its box aligns its content to the top |

## Props

| Vue        | React     | Type     | Default | Description                     |
| ---------- | --------- | -------- | ------- | ------------------------------- |
| `rows`     | `rows`    | `number` | `3`     | Minimum visible rows            |
| `max-rows` | `maxRows` | `number` |         | Beyond it, the textarea scrolls |

Value: `string`.

Autosizing uses CSS `field-sizing: content`; where it isn't supported, the
component resizes the textarea on each change.

## Accessibility

A native `<textarea>`, labelled by its Field. Enter inserts a new line.

## Custom properties

Set inline from the props, on the textarea:

| Variable                   | Default                     |
| -------------------------- | --------------------------- |
| `--od-text-input-rows`     | `3`                         |
| `--od-text-input-max-rows` | unset (grows without limit) |
