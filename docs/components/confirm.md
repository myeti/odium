# Confirm

A vertically centered, non-dismissible [Modal](./modal.md) asking a yes / no question: a title, a message,
and Cancel / Confirm buttons. With `danger`, the Confirm button is red and the
initial focus goes to Cancel.

Use it declaratively, or ask from code with a Promise — `useConfirm()` (Vue)
or `confirm()` (React) — through a `<ConfirmHost />` mounted once in the app.
The host also renders the [AlertDialog](./alert-dialog.md)s of `useAlert()` /
`alert()`.

## Usage

```vue
<!-- Once, in the app's root component. -->
<ConfirmHost />
```

```ts
const confirm = useConfirm()

async function remove() {
  const ok = await confirm({
    title: 'Delete this report?',
    message: 'This cannot be undone.',
    confirmLabel: 'Delete',
    danger: true,
  })
  if (ok) await api.delete(report)
}

await confirm('Publish the dashboard?') // a string is the title
```

```vue
<Confirm
  v-model:open="open"
  title="Leave this page?"
  message="Your unsaved changes will be lost."
  confirm-label="Leave"
  @confirm="leave"
  @cancel="stay"
/>
```

```tsx
import { ConfirmHost, confirm } from '@odium-ui/react/confirm'

<ConfirmHost />
if (await confirm({ title: 'Delete this report?', danger: true })) remove()

<Confirm open={open} onOpenChange={setOpen} title="Leave this page?" onConfirm={leave} />
```

```html
<dialog class="modal center confirm" role="alertdialog" aria-labelledby="title-id" aria-describedby="message-id">
  <div class="heading modal_header">
    …
    <h2 id="title-id" class="heading_title">Delete this report?</h2>
    …
  </div>
  <div class="modal_body">
    <p id="message-id" class="confirm_message">This cannot be undone.</p>
  </div>
  <footer class="modal_footer">
    <button class="button soft" type="button">Cancel</button>
    <button class="button danger plain" type="button">Delete</button>
  </footer>
</dialog>
```

Requests made while a dialog is shown are queued: each shows when the previous
one is answered.

## Elements

| Class              | Description                                        |
| ------------------ | -------------------------------------------------- |
| `.confirm`         | Block, on the Modal's `<dialog>` (`.modal.center`) |
| `.confirm_message` | The message, in the body                           |

See [Modal](./modal.md) for the others.

## Props

| Vue             | React                                   | Type      | Default     | Description                                         |
| --------------- | --------------------------------------- | --------- | ----------- | --------------------------------------------------- |
| `v-model:open`  | `open` / `defaultOpen` / `onOpenChange` | `boolean` | `false`     | Shown state                                         |
| `title`         | `title`                                 | `string`  |             | The question                                        |
| `message`       | `message`                               | `string`  |             | Details (describes the dialog)                      |
| `confirm-label` | `confirmLabel`                          | `string`  | `'Confirm'` |                                                     |
| `cancel-label`  | `cancelLabel`                           | `string`  | `'Cancel'`  |                                                     |
| `danger`        | `danger`                                | `boolean` | `false`     | Destructive: `danger plain` button, focus on Cancel |
| `@confirm`      | `onConfirm`                             |           |             | Confirm button                                      |
| `@cancel`       | `onCancel`                              |           |             | The Cancel button                                   |
| default slot    | `children`                              |           |             | Extra body content, after the message               |

### Programmatic API

| Vue                     | React              | Returns            |
| ----------------------- | ------------------ | ------------------ |
| `useConfirm()(options)` | `confirm(options)` | `Promise<boolean>` |
| `<ConfirmHost />`       | `<ConfirmHost />`  | Renders the queue  |

`options` is a string (the title) or `{ title, message, confirmLabel,
cancelLabel, danger }`. Nothing shows without a mounted host (a warning is
logged); mount only one, or each dialog shows twice.

## Accessibility

- `role="alertdialog"` (it interrupts to ask for an answer), named by the title
  and described by the message.
- Initial focus on Confirm, or on Cancel with `danger`, so Enter never triggers
  a destructive action by accident.
- Not dismissible: no close button, and neither Escape nor a backdrop click
  closes it — only Cancel or Confirm (a question needs an answer). Everything
  else is the [Modal](./modal.md)'s: focus trapped, then returned to the
  trigger.

## Custom properties

None of its own; see [Modal](./modal.md).
