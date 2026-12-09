# FileDropInput

Drop zone for files, with the list of selected files under it. Clicking the
zone opens the file dialog. Common props, slots and validation: see
[Forms](../forms.md). For a compact picker, see [FileInput](./file-input.md).

## Usage

```vue
<Field label="Attachments">
  <FileDropInput v-model="files" name="attachments" accept="image/*,.pdf" multiple />
</Field>
```

```tsx
<FileDropInput value={files} onChange={setFiles} name="attachments" accept="image/*,.pdf" multiple />
```

```html
<div class="input bare file-drop-input">
  <div class="input_main">
    <label class="file-drop-input_zone" for="files">
      <input class="file-drop-input_control" id="files" type="file" multiple />
      <span class="file-drop-input_icon"><svg aria-hidden="true">…</svg></span>
      <span class="file-drop-input_text">Drop files here or <span class="file-drop-input_browse">browse</span></span>
    </label>
    <ul class="file-drop-input_files">
      <li class="file-drop-input_file">
        <span class="file-drop-input_file-icon"><svg aria-hidden="true">…</svg></span>
        <span class="file-drop-input_name">report.pdf</span>
        <span class="file-drop-input_size">1.5 MB</span>
        <button class="input_button" type="button" aria-label="Remove report.pdf">…</button>
      </li>
    </ul>
  </div>
</div>
```

## Elements

| Class                        | Description                                   |
| ---------------------------- | --------------------------------------------- |
| `.file-drop-input`           | Block — on the bare `.input` box              |
| `.file-drop-input_zone`      | `<label>` drop zone, opens the file dialog    |
| `.file-drop-input_control`   | Native `<input type="file">`, visually hidden |
| `.file-drop-input_icon`      | Upload icon                                   |
| `.file-drop-input_text`      | Zone text                                     |
| `.file-drop-input_browse`    | Link-styled "browse"                          |
| `.file-drop-input_files`     | `<ul>` of selected files                      |
| `.file-drop-input_file`      | `<li>` — a file                               |
| `.file-drop-input_file-icon` | File icon                                     |
| `.file-drop-input_name`      | File name (truncated)                         |
| `.file-drop-input_size`      | Localized size                                |

## Modifiers

| Class       | Applies to              | Description               |
| ----------- | ----------------------- | ------------------------- |
| `.dragover` | `.file-drop-input_zone` | Files are dragged over it |

## Props

| Prop          | Type      | Default                | Description                                                                   |
| ------------- | --------- | ---------------------- | ----------------------------------------------------------------------------- |
| `accept`      | `string`  |                        | Native `accept`; also filters dropped files                                   |
| `multiple`    | `boolean` | `false`                | Dropped files are added to the selection; otherwise the first one replaces it |
| `dropLabel`   | `string`  | `'Drop files here or'` |                                                                               |
| `browseLabel` | `string`  | `'browse'`             |                                                                               |
| `removeLabel` | `string`  | `'Remove'`             | Remove buttons are named `` `${removeLabel} ${file.name}` ``                  |

Value: `File[]`. The native input's files follow the value, so forms submit them.

## Accessibility

- The native input stays focusable inside the zone, which shows the focus ring;
  Enter / Space open the file dialog. It is labelled by its Field.
- Dropping is a pointer-only shortcut: everything is available from the dialog.
- Each file has a remove button named after the file; removing moves the focus
  back to the input.
- `required` is native.

## Custom properties

| Variable                          | Default |
| --------------------------------- | ------- |
| `--od-file-drop-input-min-height` | `8rem`  |
