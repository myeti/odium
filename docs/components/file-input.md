# FileInput

File picker in the `.input` box: a "Browse…" button and the selected file
names. Common props, slots and validation: see [Forms](../forms.md). For a drop
zone with a file list, see [FileDropInput](./file-drop-input.md).

## Usage

```vue
<Field label="Resume">
  <FileInput v-model="resume" name="resume" accept=".pdf" required />
</Field>
```

```tsx
<FileInput value={resume} onChange={setResume} name="resume" accept=".pdf" required />
```

```html
<div class="input file-input">
  <div class="input_main">
    <input class="file-input_control" id="resume" type="file" accept=".pdf" />
    <label class="file-input_trigger" for="resume">
      <span class="file-input_button">Browse…</span>
      <span class="file-input_names">resume.pdf</span>
    </label>
  </div>
  <button class="input_button" type="button" aria-label="Clear">…</button>
</div>
```

## Elements

| Class                 | Description                                                     |
| --------------------- | --------------------------------------------------------------- |
| `.file-input`         | Block — on the `.input` box                                     |
| `.file-input_control` | Native `<input type="file">`, visually hidden                   |
| `.file-input_trigger` | `<label>` opening the file dialog                               |
| `.file-input_button`  | Full-height segment at the start edge, separated by a rule      |
| `.file-input_names`   | Selected file names (comma-separated, truncated) or placeholder |

The clear button is a shared `.input_button`, shown when files are selected.

## Modifiers

| Class    | Applies to          | Description                |
| -------- | ------------------- | -------------------------- |
| `.empty` | `.file-input_names` | No file: muted placeholder |

## Props

| Prop          | Type      | Default              | Description                         |
| ------------- | --------- | -------------------- | ----------------------------------- |
| `accept`      | `string`  |                      | Native `accept`                     |
| `multiple`    | `boolean` | `false`              | Native `multiple`                   |
| `placeholder` | `string`  | `'No file selected'` |                                     |
| `buttonLabel` | `string`  | `'Browse…'`          |                                     |
| `clearLabel`  | `string`  | `'Clear'`            | Accessible name of the clear button |

Value: `File[]`. The native input's files follow the value, so forms submit them.

## Accessibility

- The native input stays focusable: the box shows its focus ring, and Enter /
  Space open the file dialog. It is labelled by its Field.
- `required` is native.
- Clearing moves the focus back to the input.

## Custom properties

| Variable                    | Default                          |
| --------------------------- | -------------------------------- |
| `--od-file-input-button-bg` | `var(--od-color-surface-raised)` |
