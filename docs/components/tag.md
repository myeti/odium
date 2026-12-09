# Tag

A small label: a status, a category, a keyword. Tones and appearances as on
[Button](./button.md); an optional icon, an optional remove button.

## Usage

```vue
<Tag success soft :icon="CheckIcon">Paid</Tag>
<Tag main plain round small>v2.4</Tag>
<Tag soft removable label="Design" @remove="remove('Design')" />
```

```tsx
<Tag success soft icon={<CheckIcon />}>Paid</Tag>
<Tag soft removable label="Design" onRemove={() => remove('Design')} />
```

```html
<span class="tag success soft">
  <span class="tag_icon">…</span>
  <span class="tag_label">Paid</span>
  <button class="tag_remove" type="button" aria-label="Remove Paid">…</button>
</span>
```

## Elements

| Class         | Description   |
| ------------- | ------------- |
| `.tag`        | Block         |
| `.tag_icon`   | Icon          |
| `.tag_label`  | Text          |
| `.tag_remove` | Remove button |

## Modifiers

Tones (`main`, `danger`, `warn`, `success`, `invert`) and appearances
(default: border + tint, `soft`, `plain`) — see [Tones](../conventions.md#tones) —
plus `.round` and `.small`.

## Props

| Vue / React                          | Type                                            | Default    |
| ------------------------------------ | ----------------------------------------------- | ---------- |
| `label` (or default slot / children) | `string`                                        |            |
| `icon`                               | Vue: `string \| Component` · React: `ReactNode` |            |
| `removable`                          | `boolean`                                       | `false`    |
| `remove-label` / `removeLabel`       | `string`                                        | `'Remove'` |
| `@remove` / `onRemove`               |                                                 |            |
| `round`, `small`                     | `boolean`                                       |            |

## Accessibility

The remove button is named "Remove <label>". Color is never the only cue: the
text carries the meaning.
