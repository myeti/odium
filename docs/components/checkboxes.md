# Checkboxes

A group of checkboxes for picking several options. Same checkbox look as
[CheckboxInput](./checkbox-input.md). Common props, slots and validation: see
[Forms](../forms.md).

## Usage

```vue
<Field label="Notify me by">
  <Checkboxes
    v-model="channels"
    name="channels"
    :options="[
      { label: 'Email', value: 'email', hint: 'Daily digest' },
      { label: 'SMS', value: 'sms' },
      { label: 'Slack', value: 'slack', disabled: true },
    ]"
    required
  />
</Field>
<Field label="Interests">
  <Checkboxes v-model="interests" :options="['Design', 'Sales']" inline :schema="z.array(z.string()).min(2)" />
</Field>
```

```tsx
<Checkboxes value={channels} onChange={setChannels} options={options} name="channels" required />
```

```html
<div class="input bare">
  <div class="input_main">
    <div class="checkboxes [inline]" role="group" id="channels" aria-labelledby="channels-label" aria-required="true">
      <label class="checkboxes_option">
        <input
          class="checkboxes_control"
          type="checkbox"
          name="channels"
          value="email"
          aria-describedby="channels-hint-0"
        />
        <span class="checkboxes_label">Email</span>
        <span class="checkboxes_hint" id="channels-hint-0">Daily digest</span>
      </label>
      <label class="checkboxes_option disabled">
        <input class="checkboxes_control" type="checkbox" name="channels" value="slack" disabled />
        <span class="checkboxes_label">Slack</span>
      </label>
    </div>
  </div>
</div>
```

## Elements

| Class                 | Description                                  |
| --------------------- | -------------------------------------------- |
| `.checkboxes`         | Block — `role="group"`                       |
| `.checkboxes_option`  | `<label>` of one option                      |
| `.checkboxes_control` | Native checkbox, styled like CheckboxInput's |
| `.checkboxes_label`   | Option label                                 |
| `.checkboxes_hint`    | Option hint, under the label                 |

## Modifiers

| Class       | Applies to           | Description                 |
| ----------- | -------------------- | --------------------------- |
| `.inline`   | `.checkboxes`        | Options on one wrapping row |
| `.disabled` | `.checkboxes_option` | Disabled option             |

## Props

| Vue       | React     | Type                                                | Description                               |
| --------- | --------- | --------------------------------------------------- | ----------------------------------------- |
| `options` | `options` | `Array<V \| { label, value: V, hint?, disabled? }>` | Required. A plain option is its own label |
| `inline`  | `inline`  | `boolean`                                           | Horizontal, wrapping layout               |
| `name`    | `name`    | `string`                                            | Native `name` of each checkbox            |

Value: `V[]`, in the order the options were checked.

Checkboxes submit `String(value)` with a form when `V` is a string or a number,
otherwise the option's index; the component maps the selection back to the
original values. `required` (at least one checked) is handled by the component
with `required-message` / `requiredMessage`; the first checkbox carries the
group's validity, so a form submission focuses it.

## Accessibility

- A group named by its Field (`aria-labelledby`) and described by its hint and
  error; `aria-required` and `aria-invalid` are on the group.
- Each option is a native checkbox inside its `<label>`, described by its hint.
  Tab moves between options, Space toggles.
- Each row is at least 1.5rem high: the pointer target.
