// Queue of programmatic dialogs (confirm / alert), rendered one at a time by a
// host component (Vue / React ConfirmHost). Each request is a Promise settled
// when the user answers.

export type DialogTone = 'main' | 'info' | 'danger' | 'warn' | 'success'

export type DialogRequest =
  | {
      kind: 'confirm'
      title?: string
      message?: string
      confirmLabel?: string
      cancelLabel?: string
      danger?: boolean
    }
  | {
      kind: 'alert'
      title?: string
      message?: string
      okLabel?: string
      tone?: DialogTone
    }

export type DialogEntry = DialogRequest & { id: number }

type Listener = (dialogs: readonly DialogEntry[]) => void

let dialogs: readonly DialogEntry[] = []
let lastId = 0
const listeners = new Set<Listener>()
const resolvers = new Map<number, (value: boolean) => void>()

const emit = () => listeners.forEach((listener) => listener(dialogs))

// Queues a dialog; resolves with the answer (`true` for confirm / OK).
export function openDialog(request: DialogRequest): Promise<boolean> {
  if (!listeners.size) {
    console.warn('odium: no ConfirmHost is mounted, the dialog will never show.')
    return Promise.resolve(false)
  }
  const id = ++lastId
  return new Promise((resolve) => {
    resolvers.set(id, resolve)
    dialogs = [...dialogs, { ...request, id }]
    emit()
  })
}

// Settles a dialog and removes it from the queue. Ignored when already settled.
export function closeDialog(id: number, value: boolean) {
  const resolve = resolvers.get(id)
  if (!resolve) return
  resolvers.delete(id)
  dialogs = dialogs.filter((dialog) => dialog.id !== id)
  try {
    emit()
  } finally {
    resolve(value)
  }
}

export function getDialogs(): readonly DialogEntry[] {
  return dialogs
}

export function subscribe(listener: Listener): () => void {
  listeners.add(listener)
  return () => unsubscribe(listener)
}

export function unsubscribe(listener: Listener) {
  listeners.delete(listener)
}
