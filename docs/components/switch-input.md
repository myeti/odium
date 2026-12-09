# SwitchInput

An on/off switch with its label, for a setting that applies immediately. Same
API as [CheckboxInput](./checkbox-input.md). Common props, slots and
validation: see [Forms](../forms.md).

## Usage

```vue
<SwitchInput v-model="notifications" label="Email notifications" />
```

```tsx
<SwitchInput value={notifications} onChange={setNotifications} label="Email notifications" />
```

```html
<div class="input bare">
  <div class="input_main">
    <label class="switch-input">
      <input class="switch-input_control" type="checkbox" role="switch" id="notifications" />
      <span class="switch-input_label">Email notifications</span>
    </label>
  </div>
</div>
```

## Elements

| Class                   | Description                                                                  |
| ----------------------- | ---------------------------------------------------------------------------- |
| `.switch-input`         | Block — `<label>`, the whole row is clickable                                |
| `.switch-input_control` | Native checkbox with `role="switch"`: the track; the thumb is its `::before` |
| `.switch-input_label`   | Label text                                                                   |

Off, the track is outlined with a grey thumb at the inline-start edge; on, it
is filled with the primary color and the thumb moves to the inline-end edge
(right in LTR, left in RTL).

## Props

| Vue          | React      | Type                               | Description                    |
| ------------ | ---------- | ---------------------------------- | ------------------------------ |
| `label`      | `label`    | Vue: `string` · React: `ReactNode` | Label text                     |
| default slot | `children` | Vue: slot · React: `ReactNode`     | Richer label, replaces `label` |

Value: `boolean`.

## Accessibility

- A native checkbox with `role="switch"`, announced as on/off; Space toggles
  it.
- The state is shown by the thumb position, not only by color.
- The row is at least 1.5rem high: the pointer target.
