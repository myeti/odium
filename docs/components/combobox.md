# Combobox

A searchable select: typing in the input filters the options (case- and
accent-insensitive), the list opens under the box. One value, or several with
`multiple`, shown as tags before the input. Only the options can be picked: on
blur, the input shows the selection again. Common props, slots and validation:
see [Forms](../forms.md).

For free text with suggested values, use a StringInput with
[Suggestions](./suggestions.md) instead.

## Usage

```vue
<Field label="Country">
  <Combobox v-model="country" name="country" :options="countries" placeholder="Search a country" clearable required />
</Field>
<Field label="Languages">
  <Combobox v-model="languages" name="languages" :options="['French', 'English', 'Español']" multiple />
</Field>
```

```tsx
<Field label="Country">
  <Combobox value={country} onChange={setCountry} name="country" options={countries} placeholder="Search a country" clearable required />
</Field>
<Field label="Languages">
  <Combobox multiple defaultValue={['French']} name="languages" options={['French', 'English', 'Español']} />
</Field>
```

```html
<div class="input combobox multiple open">
  <div class="input_main">
    <span class="combobox_tag">
      <span class="combobox_tag-text">French</span>
      <button class="combobox_remove" type="button" aria-label="Remove French">…</button>
    </span>
    <input
      class="input_control combobox_control"
      id="c"
      type="text"
      autocomplete="off"
      role="combobox"
      aria-autocomplete="list"
      aria-expanded="true"
      aria-controls="l"
      aria-activedescendant="l-1"
    />
    <input type="hidden" name="languages" value="French" />
  </div>
  <button class="input_button combobox_clear" type="button" aria-label="Clear">…</button>
  <span class="combobox_arrow"><svg aria-hidden="true">…</svg></span>
  <div class="combobox_popup" popover="manual">
    <ul class="combobox_list" id="l" role="listbox" aria-labelledby="label" aria-multiselectable="true">
      <li class="combobox_option selected" id="l-0" role="option" aria-selected="true">
        <span class="combobox_check"><svg aria-hidden="true">…</svg></span>
        <span class="combobox_label">French</span>
      </li>
      <li class="combobox_option active" id="l-1" role="option" aria-selected="false">
        <span class="combobox_check"><svg aria-hidden="true">…</svg></span>
        <span class="combobox_label">English</span>
        <span class="combobox_hint">en</span>
      </li>
    </ul>
    <div class="combobox_empty" role="status"></div>
  </div>
</div>
```

The popup is a top-layer popover placed under the box by script, at least as
wide as it (an inline `min-inline-size`), flipped above when there's no room.

## Elements

| Class                | Description                                                       |
| -------------------- | ----------------------------------------------------------------- |
| `.combobox`          | Block — on the `.input` box                                       |
| `.combobox_control`  | The text input (with `.input_control`): `role="combobox"`         |
| `.combobox_tag`      | A selected value, with `multiple`                                 |
| `.combobox_tag-text` | Tag text (truncated)                                              |
| `.combobox_remove`   | Remove button of a tag                                            |
| `.combobox_clear`    | Clear button (with `.input_button`), with `clearable` and a value |
| `.combobox_arrow`    | Chevron; turned while open                                        |
| `.combobox_popup`    | Top-layer popover (`popover="manual"`) holding the list           |
| `.combobox_list`     | `<ul role="listbox">`                                             |
| `.combobox_option`   | `<li role="option">`                                              |
| `.combobox_check`    | Check mark, visible on selected options                           |
| `.combobox_label`    | Option label (truncated)                                          |
| `.combobox_hint`     | Option hint, at the end                                           |
| `.combobox_empty`    | "No results" message, a live region (hidden while empty)          |

## Modifiers

| Class       | Applies to         | Description                                         |
| ----------- | ------------------ | --------------------------------------------------- |
| `.multiple` | `.combobox`        | Several values: tags before the input, wrapping box |
| `.open`     | `.combobox`        | The list is shown (turns the chevron)               |
| `.active`   | `.combobox_option` | Option highlighted by the keyboard or the pointer   |
| `.selected` | `.combobox_option` | Option part of the value (shows the check mark)     |
| `.disabled` | `.combobox_option` | Option that can't be picked                         |

The `.input` box modifiers (tones, `.small`, `.valid`, `.invalid`,
`.disabled`) apply as on every control.

## Props

| Vue            | React         | Type                                                | Default        | Description                                                              |
| -------------- | ------------- | --------------------------------------------------- | -------------- | ------------------------------------------------------------------------ |
| `options`      | `options`     | `Array<V \| { label, value: V, hint?, disabled? }>` |                | Required. `V` = `string \| number`; a plain option is its own label      |
| `multiple`     | `multiple`    | `boolean`                                           | `false`        | Several values, shown as tags. Not reactive                              |
| `placeholder`  | `placeholder` | `string`                                            |                | Shown while the input is empty (with `multiple`: while there's no value) |
| `clearable`    | `clearable`   | `boolean`                                           | `false`        | A button emptying the value, shown when there's one                      |
| `name`         | `name`        | `string`                                            |                | Submitted as hidden input(s), not on the text input                      |
| `empty-label`  | `emptyLabel`  | `string`                                            | `'No results'` | Shown when no option matches                                             |
| `clear-label`  | `clearLabel`  | `string`                                            | `'Clear'`      | Accessible name of the clear button                                      |
| `remove-label` | `removeLabel` | `string`                                            | `'Remove'`     | Remove buttons are named `` `${removeLabel} ${label}` ``                 |
| slot `arrow`   | `arrow`       | Vue: slot · React: `ReactNode`                      | chevron        | Replaces the chevron                                                     |

Value: `V | null`, or `V[]` with `multiple` (in the order picked). Vue
`v-model`; React `value` / `defaultValue` / `onChange`.

With a `name`, the value is submitted as `String(value)`: one hidden input
(empty while `null`), or one per value with `multiple`. `required` is handled
by the component (`required-message` / `requiredMessage`); the text input
carries the validity, so a form submission focuses it.

Options are matched on their label: contains the query, ignoring case and
accents (`"cote"` finds "Côte d'Ivoire"). An empty query shows every option.

## Keyboard

| Key               | Action                                                                                                                |
| ----------------- | --------------------------------------------------------------------------------------------------------------------- |
| ↓ / ↑             | Open the list (on the selected option, or the first / last one), then next / previous enabled option, wrapping around |
| Alt+↓ / Alt+↑     | Open the list without moving / close it                                                                               |
| Typing            | Filters and opens the list; the first enabled match becomes active                                                    |
| Enter             | Picks the active option. Doesn't submit the form while the list is open                                               |
| Escape            | Closes the list; again: drops the typed text (the input shows the selection)                                          |
| Backspace         | With `multiple` and an empty input: removes the last value                                                            |
| Tab               | Closes the list and moves on                                                                                          |
| Home / End, ← / → | Move the caret in the input (not overridden)                                                                          |

Picking a value closes the list; with `multiple` it stays open and picking a
selected option unselects it. Disabled options are skipped.

The pointer makes the option it moves over active and picks it on click. A
click on the box or the chevron toggles the list (a click in the input only
opens it); a click outside closes it.

## Accessibility

- [ARIA combobox pattern](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/)
  with a listbox popup: the input keeps the focus (`role="combobox"`,
  `aria-autocomplete="list"`, `aria-expanded`, `aria-controls`) and points at
  the active option with `aria-activedescendant`. Clicks in the box and the
  list don't take the focus away from the input.
- The input is labelled by its Field (`for`), described by its hint and error;
  the listbox is labelled by the Field label.
- Single: the active option has `aria-selected="true"`. Multiple: the listbox
  is `aria-multiselectable` and `aria-selected` tells the selected options.
  Selected options also show a check mark (not color alone).
- Disabled options have `aria-disabled="true"`.
- The empty message is a `role="status"` live region: "No results" is
  announced.
- Tags have a remove button named after their value; removing (or clearing)
  moves the focus back to the input.
- The active option is shown by a tint, and by an outline in forced colors.

## Custom properties

| Variable                   | Default                               |
| -------------------------- | ------------------------------------- |
| `--od-combobox-max-height` | `16rem`, then the list scrolls        |
| `--od-combobox-max-width`  | `24rem` (never narrower than the box) |
| `--od-combobox-tag-bg`     | `var(--od-color-surface-raised)`      |
