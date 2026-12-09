# Toast

Short notifications stacked in a corner of the viewport, sent from code:
`useToast()` (Vue) or `toast()` (React), shown by a `<Toaster />` mounted once
in the app. They close by themselves after 5 seconds (unless `duration: 0`),
can carry an action, and can follow a Promise: a loading toast that turns into
a success or an error when it settles.

## Usage

```vue
<!-- Once, in the app's root component. -->
<Toaster placement="bottom-end" />
```

```ts
const toast = useToast() // Vue; in React: import { toast } from '@odium-ui/react/toast'

toast('Settings saved.') // a string is the message
toast.success({ title: 'Saved', message: 'Your changes are live.' })
toast.danger('The report could not be deleted.')
const id = toast({ title: 'Sticky', duration: 0 })
toast.dismiss(id) // or toast.dismiss() for all

toast({ message: 'Report archived.', action: { label: 'Undo', onClick: restore } })

toast.promise(exportPdf(), {
  loading: 'Exporting…',
  success: (file) => ({ title: 'Exported', message: `${file.name} is ready.` }),
  error: (error) => ({ title: 'Export failed', message: String(error) }),
})
```

```tsx
import { Toaster, toast } from '@odium-ui/react/toast'

<Toaster />
<Button onClick={() => toast.success('Saved')}>Save</Button>
```

```html
<div class="toaster top-end" popover="manual" role="region" aria-label="Notifications">
  <div class="toast success" role="status" aria-atomic="true">
    <span class="toast_icon"><svg aria-hidden="true">…</svg></span>
    <div class="toast_content">
      <p class="toast_title">Saved</p>
      <p class="toast_message">Your changes are live.</p>
    </div>
    <button class="button success small toast_action" type="button">Undo</button>
    <button class="button soft small toast_close" type="button" aria-label="Close">…</button>
  </div>
</div>
```

## Elements

| Class            | Description                                                                                                  |
| ---------------- | ------------------------------------------------------------------------------------------------------------ |
| `.toaster`       | Block of `<Toaster />` — a top-layer `popover="manual"` region, transparent to the pointer around the toasts |
| `.toast`         | Block — one notification                                                                                     |
| `.toast_icon`    | The tone's icon (none when neutral), or a spinner while loading                                              |
| `.toast_content` | Title and message                                                                                            |
| `.toast_title`   | Bold, in the tone's color                                                                                    |
| `.toast_message` | In the text color                                                                                            |
| `.toast_action`  | The action button (small, outlined in the tone)                                                              |
| `.toast_close`   | The close button (small, soft, icon only)                                                                    |

## Modifiers

| Class                                                      | On         | Description                                                                                  |
| ---------------------------------------------------------- | ---------- | -------------------------------------------------------------------------------------------- |
| `.top-end`, `.bottom-end`, `.top-center`, `.bottom-center` | `.toaster` | Placement; `end` follows the reading direction. The newest toast is next to the edge         |
| (none), `.main`, `.danger`, `.warn`, `.success`            | `.toast`   | Tone: neutral, info, error, warning, success. Soft appearance (tinted, on an opaque surface) |
| `.loading`                                                 | `.toast`   | Spinning icon (stopped under reduced motion)                                                 |
| `.leaving`                                                 | `.toast`   | Exit animation: fades out and collapses; removed after it                                    |

## Props

### Toaster

| Vue           | React        | Type                                                           | Default           | Description                          |
| ------------- | ------------ | -------------------------------------------------------------- | ----------------- | ------------------------------------ |
| `placement`   | `placement`  | `'top-end' \| 'bottom-end' \| 'top-center' \| 'bottom-center'` | `'top-end'`       |                                      |
| `label`       | `label`      | `string`                                                       | `'Notifications'` | Accessible name of the region        |
| `close-label` | `closeLabel` | `string`                                                       | `'Close'`         | Accessible name of the close buttons |

### Programmatic API

`toast` — returned by `useToast()` in Vue, imported in React:

| Call                                                    | Returns  | Description                                                                                                                                                                                   |
| ------------------------------------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `toast(input)`                                          | `number` | Shows a toast, returns its id                                                                                                                                                                 |
| `toast.success / danger / warn / info(input)`           | `number` | With that tone (`info` = `main`)                                                                                                                                                              |
| `toast.update(id, input)`                               |          | Replaces its content, restarts its timer                                                                                                                                                      |
| `toast.dismiss(id?)`                                    |          | Closes one toast, or all of them                                                                                                                                                              |
| `toast.promise(promise, { loading, success?, error? })` | `number` | A loading toast (sticky, spinner), turned into a success / an error toast when the Promise settles. `success` / `error` can be functions of the value / error; when omitted, the toast closes |

`input` is a string (the message) or `{ title, message, tone, duration,
action }`: `tone` is `'main' | 'info' | 'danger' | 'warn' | 'success'`
(neutral when omitted), `duration` is in ms (`5000` by default, `0` = until
closed), `action` is `{ label, onClick }` — clicking it also closes the toast.

### Toast

The item rendered by the Toaster, also exported to render a toast statically:
`title`, `message`, `main` / `danger` / `warn` / `success`, `loading`,
`leaving`, `close-label` / `closeLabel`; Vue: `action` slot, `@close`,
`@after-leave`; React: `action`, `onClose`, `onAfterLeave`.

## Accessibility

- The Toaster is a `region` landmark named "Notifications", so screen reader
  users can find past toasts.
- Each toast is a live region: `role="status"` (polite), `role="alert"` for
  danger; `aria-atomic` reads it whole, including when a loading toast turns
  into its result.
- Timing adjustable (WCAG 2.2.1): every timer pauses while the pointer is over
  the toasts or the focus is in one of them, and resumes with the time left.
  Important information shouldn't rely on a toast alone — use `duration: 0` or
  an [AlertDialog](./alert-dialog.md).
- The tone is never conveyed by color alone: each has its own icon.
- The close and action buttons are regular buttons, reachable with Tab.
- In the top layer: above the page and its popovers. A toast sent while a modal
  dialog is open is shown above it, but stays inert (unreachable) until the
  dialog closes.
- Animations use the duration tokens: instant under reduced motion.

## Custom properties

| Variable              | Default                                                |
| --------------------- | ------------------------------------------------------ |
| `--od-tone`           | per tone, set on the toast (see [Button](./button.md)) |
| `--od-toaster-width`  | `24rem` (the viewport width when narrower)             |
| `--od-toaster-offset` | `var(--od-space-m)` — distance to the viewport edges   |
