# Forms

```vue
<form class="form" @submit.prevent="save">
  <Field label="Email" hint="Work address">
    <StringInput v-model="email" name="email" type="email" :schema="z.email()" required />
  </Field>
  <Field label="City">
    <StringInput v-model="city" name="city" />
    <Suggestions :items="cities" />
  </Field>
  <button type="submit">Save</button>
</form>
```

No Form component: a native `<form>` (the `.form` class only lays it out).
Submitting it validates every control — see [Validation](#validation).

## Pieces

| Component                                  | Role                                                   |
| ------------------------------------------ | ------------------------------------------------------ |
| [`.form`](./components/form.md)            | Layout of a native `<form>`                            |
| [Field](./components/field.md)             | Label, hint, error; wires its control                  |
| Controls (below)                           | The value, validation, `.input` box                    |
| [Suggestions](./components/suggestions.md) | Combo list of values for the control of the same Field |

### Controls

| Control                                          | Value               | Native element                         | Suggestions |
| ------------------------------------------------ | ------------------- | -------------------------------------- | ----------- |
| [StringInput](./components/string-input.md)      | `string`            | `input` text/email/url/tel/search      | ✓           |
| [SecretInput](./components/secret-input.md)      | `string`            | `input[type=password]`                 |             |
| [TextInput](./components/text-input.md)          | `string`            | `textarea`, autosize                   |             |
| [NumberInput](./components/number-input.md)      | `number \| null`    | `input[type=number]`                   | ✓           |
| [SliderInput](./components/slider-input.md)      | `number`            | `input[type=range]`                    |             |
| [RangeInput](./components/range-input.md)        | `[number, number]`  | 2 × `input[type=range]`                |             |
| [DateInput](./components/date-input.md)          | `string`            | `input` date/time/…                    |             |
| [SelectInput](./components/select-input.md)      | `V \| null`         | `select`                               |             |
| [Combobox](./components/combobox.md)             | `V \| null` / `V[]` | `input[role=combobox]` + hidden inputs |             |
| [FileInput](./components/file-input.md)          | `File[]`            | `input[type=file]`                     |             |
| [FileDropInput](./components/file-drop-input.md) | `File[]`            | `input[type=file]`                     |             |
| [TagsInput](./components/tags-input.md)          | `string[]`          | `input` + hidden inputs                | ✓           |
| [CheckboxInput](./components/checkbox-input.md)  | `boolean`           | `input[type=checkbox]`                 |             |
| [SwitchInput](./components/switch-input.md)      | `boolean`           | `input[type=checkbox][role=switch]`    |             |
| [Checkboxes](./components/checkboxes.md)         | `V[]`               | checkbox group                         |             |
| [Radioboxes](./components/radioboxes.md)         | `V \| null`         | radio group                            |             |
| [ToggleInput](./components/toggle-input.md)      | `V \| null` / `V[]` | radio / checkbox group, segmented      |             |

Every control is built on a **native form element**, so it submits with a
plain `<form>`, works with the browser's autofill, and gets native keyboard
behavior and constraint validation.

## Common props

All controls share:

| Prop                                                           | Type                                            | Description                                                                                   |
| -------------------------------------------------------------- | ----------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `v-model` / `value` + `defaultValue` + `onChange`              |                                                 | The value (type per control)                                                                  |
| `schema`                                                       | Standard Schema (zod, valibot, arktype…)        | Validates the value                                                                           |
| `icon`                                                         | Vue: `string \| Component` · React: `ReactNode` | Leading icon; a string is an image URL                                                        |
| `required`, `disabled`                                         | `boolean`                                       | Native constraints                                                                            |
| `requiredMessage`                                              | `string`                                        | Message when required and empty, for controls with no native `required` (groups, tags)        |
| `small`                                                        | `boolean`                                       | Small size — see [Sizes](#sizes)                                                              |
| `id`                                                           | `string`                                        | Defaults to the Field's id                                                                    |
| `main`, `danger`, `warn`, `success`, `invert`, `soft`, `plain` | `boolean`                                       | Tones, as on Button: colored border / focus ring, `soft` (tinted, no border), `plain` (solid) |
| any other attribute (`name`, `placeholder`, `autocomplete`…)   |                                                 | Forwarded to the native element                                                               |

And three slots (React: props):

| Vue slot | React prop                         | Content                                                          |
| -------- | ---------------------------------- | ---------------------------------------------------------------- |
| `left`   | `left`                             | Inside the box, before the control (prefix)                      |
| `main`   | `renderMain: (props) => ReactNode` | Replaces the native control; receives the props to bind on yours |
| `right`  | `right`                            | Inside the box, after the control (suffix)                       |

## Sizes

Buttons, the `.input` box of every control and ToggleInput share their size:
`2.5rem` high by default, `2rem` with `small` — smaller text, icons and inner
buttons too — so a small input lines up with a small button.

The size is a set of custom properties (`--od-control-height`,
`--od-control-font-size`, `--od-control-icon-size`…), so it also comes from a
container: everything inside a small [Toolbar](./components/toolbar.md) is
small. In your own SCSS: `@include od.size(small);`.

## The `.input` box

```html
<div class="input [valid] [invalid] [disabled] [bare]">
  <span class="input_left">…</span>
  <span class="input_icon">…</span>
  <div class="input_main"><input class="input_control" /></div>
  <span class="input_right">…</span>
  <!-- built-in addons, at the edge: stepper, reveal toggle, clear, select arrow -->
</div>
```

- Icons, buttons and tags sit as far from the box's side edges as from its
  top and bottom; text keeps a `1rem` inset.
- `bare` removes the box (sliders, groups, drop zone).

## Validation

1. On every value change, the control runs its `schema` and writes the first
   issue's message into the native element with `setCustomValidity()`.
   Without a schema, the browser's own constraints apply (`required`, `type`,
   `min`, `pattern`…) with its **localized** messages.
2. The message is shown once the control is **touched** — after it loses the
   focus, or after a submit attempt — so pristine fields are never red.
3. The control is then styled `.invalid` (or `.valid` when it has a schema or
   is required and passes), gets `aria-invalid`, and its Field shows the
   message and turns its label red.

CSS also reacts to the native state, so plain HTML works too:

| State   | Matches                                   |
| ------- | ----------------------------------------- |
| invalid | `.invalid`, or containing `:user-invalid` |
| valid   | `.valid`                                  |

`:user-invalid` is used rather than `:invalid` so that empty required fields
aren't red before the user interacts with them.

### On submit

Submitting a native `<form>` (submit button, `requestSubmit()`) makes the
browser check every control and fire `invalid` on each invalid one. Odium's
controls handle it:

- every invalid control is marked touched, so **all** errors show at once;
- the browser's error bubble is canceled — the Field shows the message;
- the first invalid control of the form takes the focus;
- the submission is blocked: `submit` only fires when the form is valid.

Don't put `novalidate` on the form: it turns this check off.

A Field's `error` prop (e.g. a server error) is always shown and marks the
control invalid, but doesn't block submission.

## Accessibility

- The Field label targets the control (`for`); group controls are named by it
  with `aria-labelledby` instead.
- The control's `aria-describedby` references the hint and the error. The error
  is a polite live region.
- The required asterisk is CSS-generated and silent: the control itself is
  announced as required.
- Suggestions implement the ARIA combobox pattern.
