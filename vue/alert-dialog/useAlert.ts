import { openDialog } from '../../utils/dialogs'

export type AlertOptions = {
  title?: string
  message?: string
  okLabel?: string
  // `info` is the same as `main` (the default).
  tone?: 'main' | 'info' | 'danger' | 'warn' | 'success'
}

// Shows a message through the mounted <ConfirmHost />: resolves once it's
// acknowledged (or dismissed). A string is the title.
export function useAlert() {
  return async (options: string | AlertOptions): Promise<void> => {
    await openDialog({ kind: 'alert', ...(typeof options === 'string' ? { title: options } : options) })
  }
}
