import { openDialog } from '../../utils/dialogs'

export type ConfirmOptions = {
  title?: string
  message?: string
  confirmLabel?: string
  cancelLabel?: string
  danger?: boolean
}

// Asks a question through the mounted <ConfirmHost />: resolves `true` when
// confirmed, `false` otherwise. A string is the title.
export function useConfirm() {
  return (options: string | ConfirmOptions): Promise<boolean> =>
    openDialog({ kind: 'confirm', ...(typeof options === 'string' ? { title: options } : options) })
}
