# Radioboxes

A radio group for picking one option. Common props, slots and validation: see
[Forms](../forms.md).

## Usage

```vue
<Field label="Plan">
  <Radioboxes
    v-model="plan"
    :options="[
      { label: 'Starter', value: 'starter', hint: 'Up to 3 seats' },
      { label: 'Team', value: 'team' },
      { label: 'Enterprise', value: 'enterprise', disabled: true },
    ]"
    required
  />
</Field>
<Field label="Size">
  <Radioboxes v-model="size" :options="['S', 'M', 'L']" inline />
</Field>
```

```tsx
<Radioboxes value={plan} onChange={setPlan} options={plans} required />
```

```html
<div class="input bare">
  <div class="input_main">
    <div class="radioboxes [inline]" role="radiogroup" id="plan" aria-labelledby="plan-label" aria-required="true">
      <label class="radioboxes_option">
        <input
          class="radioboxes_control"
          type="radio"
          name="plan"
          value="starter"
          required
          aria-describedby="plan-hint-0"
        />
        <span class="radioboxes_label">Starter</span>
        <span class="radioboxes_hint" id="plan-hint-0">Up to 3 seats</span>
      </label>
      <label class="radioboxes_option">
        <input class="radioboxes_control" type="radio" name="plan" value="team" required />
        <span class="radioboxes_label">Team</span>
      </label>
    </div>
  </div>
</div>
```

## Elements

| Class                 | Description                                                        |
| --------------------- | ------------------------------------------------------------------ |
| `.radioboxes`         | Block — `role="radiogroup"`                                        |
| `.radioboxes_option`  | `<label>` of one option                                            |
| `.radioboxes_control` | Native radio, restyled: round, a primary ring and dot when checked |
| `.radioboxes_label`   | Option label                                                       |
| `.radioboxes_hint`    | Option hint, under the label                                       |

## Modifiers

| Class       | Applies to           | Description                 |
| ----------- | -------------------- | --------------------------- |
| `.inline`   | `.radioboxes`        | Options on one wrapping row |
| `.disabled` | `.radioboxes_option` | Disabled option             |

## Props

| Vue       | React     | Type                                                | Description                                      |
| --------- | --------- | --------------------------------------------------- | ------------------------------------------------ |
| `options` | `options` | `Array<V \| { label, value: V, hint?, disabled? }>` | Required. A plain option is its own label        |
| `inline`  | `inline`  | `boolean`                                           | Horizontal, wrapping layout                      |
| `name`    | `name`    | `string`                                            | Native radio group name. Default: the control id |

Value: `V | null` — `null` until an option is picked.

Radios submit `String(value)` with a form when `V` is a string or a number,
otherwise the option's index; the component maps the selection back to the
original value. `required` is native (set on each radio); the first radio
carries the group's validity.

## Accessibility

- A `radiogroup` named by its Field (`aria-labelledby`) and described by its
  hint and error.
- Native radios sharing a `name`: Tab enters the group on the checked radio,
  the arrow keys move and select (←/→ follow the reading direction), disabled
  options are skipped.
- Each row is at least 1.5rem high: the pointer target.
