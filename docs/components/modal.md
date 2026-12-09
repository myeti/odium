# Modal

A dialog over the page, built on the native `<dialog>` opened with
`showModal()`: it sits in the top layer (never clipped, rendered where it's
declared), the rest of the page is inert — so the focus is trapped natively —
and Escape closes it. A header (a [Heading](./heading.md): title, subtitle,
actions and a close button), a body that scrolls when tall, and an optional
footer for the actions.

Centered from `tablet` up; a bottom sheet (full width, rounded top) below.
[Confirm](./confirm.md) and [AlertDialog](./alert-dialog.md) are built on it.

## Usage

```vue
<Button main plain @click="open = true">Rename report</Button>

<Modal v-model:open="open" title="Rename report" subtitle="Visible to the workspace">
  <template #header>
    <Button small soft aria-label="Refresh" :icon-left="RefreshIcon" />
  </template>

  <Field label="Name"><StringInput v-model="name" data-autofocus /></Field>

  <template #footer>
    <Button soft @click="open = false">Cancel</Button>
    <Button main plain @click="save">Save</Button>
  </template>
</Modal>
```

```tsx
const [open, setOpen] = useState(false)

<Modal
  open={open}
  onOpenChange={setOpen}
  title="Rename report"
  footer={<Button main plain onClick={save}>Save</Button>}
>
  <Field label="Name"><StringInput data-autofocus /></Field>
</Modal>
```

```html
<dialog class="modal" aria-labelledby="title-id">
  <div class="heading modal_header">
    <div class="heading_left">
      <div class="heading_text">
        <h2 id="title-id" class="heading_title">Rename report</h2>
        <p class="heading_subtitle">Visible to the workspace</p>
      </div>
    </div>
    <div class="heading_right">
      …
      <button class="button soft small modal_close" type="button" aria-label="Close">…</button>
    </div>
  </div>
  <div class="modal_body">…</div>
  <footer class="modal_footer">…</footer>
</dialog>
```

With plain HTML, open it with `dialog.showModal()` and close it with
`dialog.close()`.

## Elements

| Class           | Description                                                                                  |
| --------------- | -------------------------------------------------------------------------------------------- |
| `.modal`        | Block — `<dialog>`                                                                           |
| `.modal_header` | A [Heading](./heading.md) of level 2; its `right` holds the header slot and the close button |
| `.modal_close`  | The close button (a small soft icon [Button](./button.md))                                   |
| `.modal_body`   | Default slot; scrolls when the content is taller than the viewport                           |
| `.modal_footer` | Footer slot: separated by a rule, content aligned to the end                                 |

## Modifiers

| Class     | Description                                                          |
| --------- | -------------------------------------------------------------------- |
| (none)    | Default size: `40rem` wide, as tall as its content; near the top     |
| `.wide`   | `64rem` wide                                                         |
| `.full`   | The whole viewport but a margin (the whole screen below `tablet`)    |
| `.center` | Vertically centered instead of near the top (alerts, confirmations…) |

Horizontally centered from `tablet` up; when the content is taller than the
viewport, only the body scrolls. Below `tablet`, every size is a full-width
bottom sheet.

## Props

| Vue            | React                                   | Type                            | Default     | Description                                                                                |
| -------------- | --------------------------------------- | ------------------------------- | ----------- | ------------------------------------------------------------------------------------------ |
| `v-model:open` | `open` / `defaultOpen` / `onOpenChange` | `boolean`                       | `false`     | Shown state                                                                                |
| `title`        | `title`                                 | `string`                        |             | `<h2>`, names the dialog                                                                   |
| `subtitle`     | `subtitle`                              | `string`                        |             |                                                                                            |
| `size`         | `size`                                  | `'default' \| 'wide' \| 'full'` | `'default'` |                                                                                            |
| `placement`    | `placement`                             | `'top' \| 'center'`             | `'top'`     | Near the top, or vertically centered                                                       |
| `persistent`   | `persistent`                            | `boolean`                       | `false`     | Not closed by a backdrop click (Escape and the close button still close it)                |
| `dismissible`  | `dismissible`                           | `boolean`                       | `true`      | `false`: no close button, backdrop click or Escape — only the modal's own buttons close it |
| `close-label`  | `closeLabel`                            | `string`                        | `'Close'`   | Accessible name of the close button                                                        |
| `header` slot  | `header`                                | `ReactNode`                     |             | Header actions, before the close button                                                    |
| `icon` slot    | `icon`                                  | `ReactNode`                     |             | Before the title (used by AlertDialog)                                                     |
| default slot   | `children`                              |                                 |             | Body                                                                                       |
| `footer` slot  | `footer`                                | `ReactNode`                     |             | Actions                                                                                    |

Other attributes go to the `<dialog>` (`role`, `aria-describedby`,
`aria-label` when there's no title…).

## Accessibility

- A native modal `<dialog>`: `role="dialog"` and `aria-modal` are implied, the
  page behind is inert (no focus or pointer can reach it), so the focus is
  trapped without a script — and Tab can still reach the browser's UI, so it's
  not a keyboard trap.
- Named by its title (`aria-labelledby`); without a title, pass an
  `aria-label`.
- Initial focus: the first element with `data-autofocus` (both
  implementations — React doesn't render `autofocus`) or `autofocus` (Vue,
  HTML), otherwise the browser's choice (the first focusable element: the close
  button).
- Closing returns the focus to the element focused before opening (the
  browser does it; the component also covers a focus lost meanwhile).
- Escape closes it — through `v-model:open` / `onOpenChange`, so a controlled
  modal stays in charge — as do the close button and a backdrop click (unless
  `persistent`). With `dismissible` false, none of them does: the modal's own
  buttons are the only way out (Confirm). A backdrop click must start and end outside the dialog, so
  selecting text past its edge doesn't close it.
- The page doesn't scroll behind an open modal (`:root:has(.modal:modal)`).
- Animations use the duration tokens: instant under reduced motion.

## Custom properties

| Variable              | Default                                             |
| --------------------- | --------------------------------------------------- |
| `--od-modal-width`    | `40rem`; `64rem` with `.wide`                       |
| `--od-modal-offset`   | `min(10dvh, 6rem)` — space above a top-placed modal |
| `--od-modal-bg`       | `var(--od-color-surface-raised)`                    |
| `--od-modal-padding`  | `var(--od-space-m)`                                 |
| `--od-modal-backdrop` | `--od-color-bg` at 60% (blurred)                    |
