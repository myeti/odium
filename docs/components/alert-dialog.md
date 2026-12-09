# AlertDialog

A vertically centered [Modal](./modal.md) with a message and a single acknowledgement
button. Its tone — `main` (info, the default), `danger`, `warn`, `success` —
sets the icon next to the title and the button's color.

Use it declaratively, or from code with a Promise — `useAlert()` (Vue) or
`alert()` (React) — through the `<ConfirmHost />` of [Confirm](./confirm.md),
mounted once in the app.

## Usage

```ts
const alert = useAlert()

await alert({ tone: 'danger', title: 'Sync failed', message: 'Try again later.' })
await alert('Export ready') // a string is the title
```

```vue
<AlertDialog v-model:open="open" warn title="Session expired" message="Sign in again." ok-label="Got it" />
```

```tsx
import { alert, AlertDialog } from '@odium-ui/react/alert-dialog'
import { ConfirmHost } from '@odium-ui/react/confirm'

<ConfirmHost />
await alert({ tone: 'success', title: 'Export ready' })

<AlertDialog open={open} onOpenChange={setOpen} warn title="Session expired" />
```

```html
<dialog
  class="modal center alert-dialog warn"
  role="alertdialog"
  aria-labelledby="title-id"
  aria-describedby="message-id"
>
  <div class="heading modal_header">
    <div class="heading_left">
      <span class="alert-dialog_icon"><svg aria-hidden="true">…</svg></span>
      <div class="heading_text"><h2 id="title-id" class="heading_title">Session expired</h2></div>
    </div>
    <div class="heading_right">…close button…</div>
  </div>
  <div class="modal_body">
    <p id="message-id" class="alert-dialog_message">Sign in again.</p>
  </div>
  <footer class="modal_footer">
    <button class="button warn plain" type="button" data-autofocus>OK</button>
  </footer>
</dialog>
```

## Elements

| Class                   | Description                                           |
| ----------------------- | ----------------------------------------------------- |
| `.alert-dialog`         | Block, on the Modal's `<dialog>` (`.modal.center`)    |
| `.alert-dialog_icon`    | The tone's icon, in a tinted circle, before the title |
| `.alert-dialog_message` | The message, in the body                              |

See [Modal](./modal.md) for the others.

## Modifiers

| Class      | Icon      | Description     |
| ---------- | --------- | --------------- |
| (none)     | `info`    | Same as `.main` |
| `.main`    | `info`    | Accent color    |
| `.danger`  | `danger`  | Red             |
| `.warn`    | `warning` | Orange          |
| `.success` | `success` | Green           |

## Props

| Vue                                 | React                                   | Type      | Default   | Description                                              |
| ----------------------------------- | --------------------------------------- | --------- | --------- | -------------------------------------------------------- |
| `v-model:open`                      | `open` / `defaultOpen` / `onOpenChange` | `boolean` | `false`   | Shown state                                              |
| `title`                             | `title`                                 | `string`  |           |                                                          |
| `message`                           | `message`                               | `string`  |           | Describes the dialog                                     |
| `ok-label`                          | `okLabel`                               | `string`  | `'OK'`    |                                                          |
| `close-label`                       | `closeLabel`                            | `string`  | `'Close'` | The Modal's close button                                 |
| `main`, `danger`, `warn`, `success` | same                                    | `boolean` |           | Tone                                                     |
| `@close`                            | `onClose`                               |           |           | Acknowledged: OK, Escape, close button or backdrop click |
| default slot                        | `children`                              |           |           | Extra body content, after the message                    |

### Programmatic API

| Vue                   | React            | Returns         |
| --------------------- | ---------------- | --------------- |
| `useAlert()(options)` | `alert(options)` | `Promise<void>` |

`options` is a string (the title) or `{ title, message, okLabel, tone }`, with
`tone` one of `'main' | 'info' | 'danger' | 'warn' | 'success'` (`info` =
`main`). Rendered by `<ConfirmHost />`, in the same queue as the confirms.

## Accessibility

- `role="alertdialog"`, named by the title and described by the message.
- The initial focus is on the OK button.
- The tone is never conveyed by color alone: each has its own icon (decorative,
  the title carries the meaning).
- Everything else is the [Modal](./modal.md)'s: focus trapped, Escape, focus
  returned to the trigger.

## Custom properties

| Variable                 | Default                                                                                      |
| ------------------------ | -------------------------------------------------------------------------------------------- |
| `--od-tone`              | per tone, set on the dialog (see [Button](./button.md))                                      |
| `--od-alert-dialog-tone` | `var(--od-tone)`, set on the dialog: hands the tone (which doesn't inherit) down to the icon |

See also [Modal](./modal.md)'s.
