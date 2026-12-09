// Host of the toasts sent with toast(): a top-layer region in a corner of the
// viewport. Mount it once, e.g. in the app's root component. Timers pause
// while the pointer is over the toasts or the focus is in them (WCAG 2.2.1).
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ComponentPropsWithRef,
  type FocusEvent,
  type PointerEvent,
} from 'react'
import { cx } from '../../utils'
import { getToasts, pauseToasts, removeToast, resumeToasts, subscribe, toast, type ToastEntry } from '../../utils/toast'
import { Button } from '../button/Button'
import { Toast } from './Toast'

export type ToasterProps = Omit<ComponentPropsWithRef<'div'>, 'children' | 'ref'> & {
  // `end` follows the reading direction.
  placement?: 'top-end' | 'bottom-end' | 'top-center' | 'bottom-center'
  label?: string
  closeLabel?: string
}

export function Toaster({
  placement = 'top-end',
  label = 'Notifications',
  closeLabel = 'Close',
  className,
  ...props
}: ToasterProps) {
  const toasts = useSyncExternalStore(subscribe, getToasts, getToasts)
  const region = useRef<HTMLDivElement>(null)
  const previous = useRef<readonly ToastEntry[]>([])
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)

  useLayoutEffect(() => {
    region.current?.showPopover()
  }, [])

  useLayoutEffect(() => {
    const el = region.current
    const added = toasts.some((item) => !previous.current.some((t) => t.id === item.id))
    previous.current = toasts
    // A modal dialog opened since sits above: show the region again to come
    // back on top of the top layer.
    if (added && el && document.querySelector(':modal')) {
      el.hidePopover()
      el.showPopover()
    }
    // A focused toast that was removed doesn't always fire focusout.
    if (el && !el.contains(document.activeElement)) setFocused(false)
  }, [toasts])

  useEffect(() => {
    if (hovered || focused) pauseToasts()
    else resumeToasts()
  }, [hovered, focused])

  useEffect(() => () => resumeToasts(), [])

  const leaves = (event: FocusEvent | PointerEvent) => !region.current?.contains(event.relatedTarget as Node | null)

  return (
    <div
      ref={region}
      popover="manual"
      role="region"
      aria-label={label}
      className={cx('toaster', placement, className)}
      {...props}
      onPointerOver={() => setHovered(true)}
      onPointerOut={(event) => setHovered(!leaves(event))}
      onFocus={() => setFocused(true)}
      onBlur={(event) => setFocused(!leaves(event))}
    >
      {toasts.map((item) => (
        <Toast
          key={item.id}
          title={item.title}
          message={item.message}
          main={item.tone === 'main'}
          danger={item.tone === 'danger'}
          warn={item.tone === 'warn'}
          success={item.tone === 'success'}
          loading={item.loading}
          leaving={item.leaving}
          closeLabel={closeLabel}
          onClose={() => toast.dismiss(item.id)}
          onAfterLeave={() => removeToast(item.id)}
          action={
            item.action && (
              <Button
                className="toast_action"
                small
                main={item.tone === 'main'}
                danger={item.tone === 'danger'}
                warn={item.tone === 'warn'}
                success={item.tone === 'success'}
                onClick={() => {
                  item.action?.onClick()
                  toast.dismiss(item.id)
                }}
              >
                {item.action.label}
              </Button>
            )
          }
        />
      ))}
    </div>
  )
}
