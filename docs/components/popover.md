# Popover

A panel anchored to its trigger: notifications, filters, a small form. A
top-layer `popover="auto"`: a click outside, Escape or another popover opening
closes it; the trigger's `popovertarget` toggles it and puts it next in the Tab
order. Kept next to the trigger (utils/anchor), flipped and shifted to stay in
view.

For a list of actions, use [Dropdown](./dropdown.md) (a menu); for a short
description, [Tooltip](./tooltip.md).

## Usage

```vue
<Popover title="Filters" align="end">
  <template #trigger="{ props, open }">
    <Button v-bind="props" :aria-expanded="open" soft>Filters</Button>
  </template>
  …
  <template #footer><Button small main plain>Apply</Button></template>
</Popover>

<!-- Default trigger: a Button with the label -->
<Popover label="About">…</Popover>
```

```tsx
<Popover
  title="Filters"
  align="end"
  trigger={(props, open) => (
    <Button {...props} aria-expanded={open} soft>
      Filters
    </Button>
  )}
  footer={
    <Button small main plain>
      Apply
    </Button>
  }
>
  …
</Popover>
```

```html
<span class="popover_trigger">
  <button class="button" popovertarget="filters" aria-haspopup="dialog" aria-controls="filters">Filters</button>
</span>
<div id="filters" class="popover" popover="auto" role="dialog" aria-labelledby="filters-title">
  <div class="heading popover_header">
    …
    <h3 id="filters-title" class="heading_title">Filters</h3>
    …
  </div>
  <div class="popover_body">…</div>
  <div class="popover_footer">…</div>
</div>
```

## Elements

| Class              | Description                                                          |
| ------------------ | -------------------------------------------------------------------- |
| `.popover_trigger` | Wraps the trigger; positioned (holds a floating [Badge](./badge.md)) |
| `.popover`         | The panel: raised surface, shadow `l`, fades in                      |
| `.popover_header`  | A [Heading](./heading.md) (level 3) with the `actions`               |
| `.popover_body`    | Scrolls beyond `--od-popover-max-height`                             |
| `.popover_footer`  | Below a rule                                                         |

## Props

| Vue prop                     | React prop                              | Type                                    | Description                                               |
| ---------------------------- | --------------------------------------- | --------------------------------------- | --------------------------------------------------------- |
| `title`                      | `title`                                 | `string`                                | Header title, names the dialog                            |
| `subtitle`                   | `subtitle`                              | `string`                                |                                                           |
| `label`                      | `label`                                 | `string`                                | Default trigger's text; the dialog's name without a title |
| `placement`                  | `placement`                             | `'top' \| 'bottom' \| 'start' \| 'end'` | Default `bottom`                                          |
| `align`                      | `align`                                 | `'start' \| 'center' \| 'end'`          | Default `start`                                           |
| `v-model:open`               | `open` / `defaultOpen` / `onOpenChange` | `boolean`                               |                                                           |
| `#trigger="{ props, open }"` | `trigger(props, open)`                  | slot / function                         | Custom trigger: spread `props` on a `<button>`            |
| `#actions`                   | `actions`                               | slot / `ReactNode`                      | Header end                                                |
| `#footer`                    | `footer`                                | slot / `ReactNode`                      |                                                           |

Trigger props: `popovertarget` (React: `popoverTarget`), `aria-haspopup`,
`aria-controls`; add `aria-expanded` from `open`.

## Accessibility

- A non-modal `dialog` named by its title. Focus stays where it is: Tab from the
  trigger moves into the panel (native popover focus order), Escape closes it
  and returns the focus to the trigger.
- Light dismiss is native: no script listens to the whole page.

## Custom properties

| Variable                  | Default                        |
| ------------------------- | ------------------------------ |
| `--od-popover-width`      | `22rem` (at most the viewport) |
| `--od-popover-max-height` | `32rem`                        |
| `--od-popover-padding`    | `var(--od-space-m)`            |
