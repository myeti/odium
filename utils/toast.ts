// Toast notifications store, rendered by a host component (Vue / React
// Toaster). Auto-dismiss timers live here so every host behaves the same; the
// host pauses them on hover and focus (WCAG 2.2.1).

export type ToastTone = 'main' | 'info' | 'danger' | 'warn' | 'success'

export type ToastAction = { label: string; onClick: () => void }

export type ToastOptions = {
  title?: string
  message?: string
  tone?: ToastTone
  // In ms; 0 keeps the toast until dismissed.
  duration?: number
  action?: ToastAction
  // Shows a spinner (toast.promise).
  loading?: boolean
}

export type ToastInput = string | ToastOptions

export type ToastEntry = Omit<ToastOptions, 'tone' | 'duration'> & {
  id: number
  // `info` is normalized to `main`.
  tone?: Exclude<ToastTone, 'info'>
  duration: number
  // Dismissed: the host plays the exit animation, then calls removeToast().
  leaving: boolean
}

export type ToastPromiseMessages<T> = {
  loading: ToastInput
  // Omitted: the toast is dismissed when the Promise settles.
  success?: ToastInput | ((value: T) => ToastInput)
  error?: ToastInput | ((error: unknown) => ToastInput)
}

export const defaultDuration = 5000
// Removes a dismissed toast even if no host finishes its exit animation.
const leaveTimeout = 1000

type Listener = (toasts: readonly ToastEntry[]) => void
type Timer = { remaining: number; start: number; handle?: ReturnType<typeof setTimeout> }

let toasts: readonly ToastEntry[] = []
let lastId = 0
let paused = false
const listeners = new Set<Listener>()
const timers = new Map<number, Timer>()
const leaveTimers = new Map<number, ReturnType<typeof setTimeout>>()

const emit = () => listeners.forEach((listener) => listener(toasts))

const normalize = (input: ToastInput): ToastOptions => (typeof input === 'string' ? { message: input } : input)

const entry = (id: number, options: ToastOptions): ToastEntry => {
  const { tone, duration, ...rest } = options
  return {
    ...rest,
    id,
    tone: tone === 'info' ? 'main' : tone,
    duration: duration ?? (options.loading ? 0 : defaultDuration),
    leaving: false,
  }
}

const run = (id: number, timer: Timer) => {
  timer.start = Date.now()
  timer.handle = setTimeout(() => dismiss(id), timer.remaining)
}

const schedule = (id: number, duration: number) => {
  clearTimeout(timers.get(id)?.handle)
  timers.delete(id)
  if (!Number.isFinite(duration) || duration <= 0) return
  const timer: Timer = { remaining: duration, start: 0 }
  timers.set(id, timer)
  if (!paused) run(id, timer)
}

function show(input: ToastInput): number {
  const id = ++lastId
  const toast = entry(id, normalize(input))
  toasts = [...toasts, toast]
  schedule(id, toast.duration)
  emit()
  return id
}

// Replaces a toast's content entirely (and restarts its timer).
function update(id: number, input: ToastInput) {
  const previous = toasts.find((toast) => toast.id === id)
  if (!previous || previous.leaving) return
  const next = entry(id, normalize(input))
  toasts = toasts.map((toast) => (toast.id === id ? next : toast))
  schedule(id, next.duration)
  emit()
}

// Dismisses a toast, or all of them without an id.
function dismiss(id?: number) {
  const targets = toasts.filter((toast) => (id === undefined || toast.id === id) && !toast.leaving)
  if (!targets.length) return
  const targetIds = new Set(targets.map((target) => target.id))
  for (const target of targets) {
    clearTimeout(timers.get(target.id)?.handle)
    timers.delete(target.id)
    if (listeners.size) {
      clearTimeout(leaveTimers.get(target.id))
      leaveTimers.set(
        target.id,
        setTimeout(() => removeToast(target.id), leaveTimeout),
      )
    }
  }
  toasts = listeners.size
    ? toasts.map((toast) => (targetIds.has(toast.id) ? { ...toast, leaving: true } : toast))
    : toasts.filter((toast) => !targetIds.has(toast.id))
  emit()
}

function promise<T>(promise: Promise<T>, messages: ToastPromiseMessages<T>): number {
  const id = show({ ...normalize(messages.loading), loading: true })
  const settle = <V>(message: ToastInput | ((value: V) => ToastInput) | undefined, value: V, tone: ToastTone) => {
    if (message === undefined) return dismiss(id)
    try {
      const options = normalize(typeof message === 'function' ? message(value) : message)
      update(id, { tone, ...options, loading: false })
    } catch {
      dismiss(id)
    }
  }
  promise.then(
    (value) => settle(messages.success, value, 'success'),
    (error: unknown) => settle(messages.error, error, 'danger'),
  )
  return id
}

const withTone = (tone: ToastTone) => (input: ToastInput) => show({ ...normalize(input), tone })

// toast('Saved') · toast({ title, message, tone, duration, action }) → id
export const toast = Object.assign(show, {
  success: withTone('success'),
  danger: withTone('danger'),
  warn: withTone('warn'),
  info: withTone('main'),
  update,
  dismiss,
  promise,
})

export type ToastApi = typeof toast

// Removes a dismissed toast once its exit animation is done.
export function removeToast(id: number) {
  clearTimeout(leaveTimers.get(id))
  leaveTimers.delete(id)
  if (!toasts.some((toast) => toast.id === id)) return
  toasts = toasts.filter((toast) => toast.id !== id)
  emit()
}

// Stops every timer (hover / focus on the toasts), keeping the time left.
export function pauseToasts() {
  if (paused) return
  paused = true
  for (const timer of timers.values()) {
    clearTimeout(timer.handle)
    timer.remaining = Math.max(0, timer.remaining - (Date.now() - timer.start))
  }
}

export function resumeToasts() {
  if (!paused) return
  paused = false
  for (const [id, timer] of timers) run(id, timer)
}

export function getToasts(): readonly ToastEntry[] {
  return toasts
}

export function subscribe(listener: Listener): () => void {
  listeners.add(listener)
  return () => unsubscribe(listener)
}

export function unsubscribe(listener: Listener) {
  listeners.delete(listener)
  if (!listeners.size) paused = false
}
