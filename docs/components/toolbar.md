# Toolbar

A row of controls over a table, a list or a chart: search and filters at the
start — a first input takes the room left — and actions at the end. Wraps on
narrow widths. `small` sizes every Button and control inside it alike.

## Usage

```vue
<Toolbar label="Filters" small>
  <StringInput type="search" aria-label="Search" />
  <ToggleInput v-model="status" :options="statuses" aria-label="Status" />
  <template #end><Button main plain>New</Button></template>
</Toolbar>
```

```tsx
<Toolbar
  label="Filters"
  small
  end={
    <Button main plain>
      New
    </Button>
  }
>
  …
</Toolbar>
```

```html
<div class="toolbar small" role="group" aria-label="Filters">
  <div class="toolbar_start">…</div>
  <div class="toolbar_end">…</div>
</div>
```

## Elements

| Class            | Description                                                  |
| ---------------- | ------------------------------------------------------------ |
| `.toolbar`       | Block                                                        |
| `.toolbar_start` | Default slot / children; its first `.input` grows (16–24rem) |
| `.toolbar_end`   | `end` slot; pushed to the inline end                         |

## Modifiers

| Class    | Description                                                                          |
| -------- | ------------------------------------------------------------------------------------ |
| `.small` | Small controls inside: Buttons, inputs, ToggleInput (see [sizes](../forms.md#sizes)) |

## Props

| Vue prop | React prop | Type               | Description                                  |
| -------- | ---------- | ------------------ | -------------------------------------------- |
| `label`  | `label`    | `string`           | Names it as a group for assistive technology |
| `small`  | `small`    | `boolean`          |                                              |
| `#end`   | `end`      | slot / `ReactNode` |                                              |

## Accessibility

A `group` when named, not an ARIA `toolbar`: its controls keep their own
keyboard behavior and their place in the Tab order (an ARIA toolbar would take
the arrow keys that inputs need).

## Custom properties

| Variable           | Default             |
| ------------------ | ------------------- |
| `--od-toolbar-gap` | `var(--od-space-s)` |
