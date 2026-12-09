# TagsInput

A list of strings typed as tags. Works with [Suggestions](./suggestions.md)
(picking an option adds a tag). Common props, slots and validation: see
[Forms](../forms.md).

## Usage

```vue
<Field label="Skills">
  <TagsInput v-model="skills" name="skills" :schema="z.array(z.string()).max(5, 'At most 5 skills')" />
  <Suggestions :items="['Vue', 'React', 'TypeScript']" />
</Field>
```

```tsx
<Field label="Skills">
  <TagsInput value={skills} onChange={setSkills} name="skills" />
  <Suggestions items={['Vue', 'React', 'TypeScript']} />
</Field>
```

```html
<div class="input tags-input">
  <div class="input_main">
    <span class="tags-input_tag">
      <span class="tags-input_text">Vue</span>
      <button class="tags-input_remove" type="button" aria-label="Remove Vue">…</button>
    </span>
    <input class="input_control tags-input_control" type="text" />
    <input type="hidden" name="skills" value="Vue" />
  </div>
</div>
```

## Elements

| Class                 | Description                                    |
| --------------------- | ---------------------------------------------- |
| `.tags-input`         | Block — on the `.input` box; its content wraps |
| `.tags-input_tag`     | A tag                                          |
| `.tags-input_text`    | Tag text (truncated)                           |
| `.tags-input_remove`  | Remove button                                  |
| `.tags-input_control` | Draft text input (with `.input_control`)       |

## Props

| Prop          | Type       | Default          | Description                                              |
| ------------- | ---------- | ---------------- | -------------------------------------------------------- |
| `name`        | `string`   |                  | Submitted as one hidden input per tag (not on the draft) |
| `separators`  | `string[]` | `['Enter', ',']` | Keys (`KeyboardEvent.key`) adding the draft as a tag     |
| `removeLabel` | `string`   | `'Remove'`       | Remove buttons are named `` `${removeLabel} ${tag}` ``   |

Value: `string[]`. Tags are trimmed, non-empty and unique. `required` is
handled by the control (`requiredMessage`).

## Accessibility

| Key                      | Action                                                            |
| ------------------------ | ----------------------------------------------------------------- |
| Enter / `,` (separators) | Add the draft as a tag (Enter on an empty draft submits the form) |
| Backspace (empty draft)  | Remove the last tag                                               |
| Tab / blur               | Add the draft as a tag                                            |

- The draft input is labelled by its Field; with Suggestions it becomes a
  combobox, and Enter on an active option picks it instead.
- Pasting text with separators adds several tags.
- Each tag has a remove button named after it; removing moves the focus back
  to the draft input.

## Custom properties

| Variable                 | Default                          |
| ------------------------ | -------------------------------- |
| `--od-tags-input-tag-bg` | `var(--od-color-surface-raised)` |
