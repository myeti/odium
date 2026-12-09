import { toast } from '../../utils/toast'

export type ToastTone = 'main' | 'info' | 'danger' | 'warn' | 'success'

export type ToastOptions = {
  title?: string
  message?: string
  // `info` is the same as `main`.
  tone?: ToastTone
  // In ms (5000 by default); 0 keeps the toast until dismissed.
  duration?: number
  action?: { label: string; onClick: () => void }
}

export type ToastInput = string | ToastOptions

export type ToastApi = {
  // A string is the message. Returns the toast's id.
  (input: ToastInput): number
  success: (input: ToastInput) => number
  danger: (input: ToastInput) => number
  warn: (input: ToastInput) => number
  info: (input: ToastInput) => number
  // Replaces a toast's content.
  update: (id: number, input: ToastInput) => void
  // Without an id, dismisses every toast.
  dismiss: (id?: number) => void
  // A loading toast, updated when the Promise settles (dismissed if the
  // matching message is omitted).
  promise: <T>(
    promise: Promise<T>,
    messages: {
      loading: ToastInput
      success?: ToastInput | ((value: T) => ToastInput)
      error?: ToastInput | ((error: unknown) => ToastInput)
    },
  ) => number
}

// Notifications shown by the mounted <Toaster />.
export function useToast(): ToastApi {
  return toast
}
