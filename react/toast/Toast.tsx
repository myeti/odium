// One notification, as rendered by <Toaster />. A live region of its own:
// `status` (polite), or `alert` for danger.
import { useLayoutEffect, useRef, type ComponentPropsWithRef, type ReactNode } from 'react'
import { cx } from '../../utils'
import { Button } from '../button/Button'
import { Icon } from '../_internal/Icon'
import { useLatest } from '../_internal/useLatest'

export type ToastProps = Omit<ComponentPropsWithRef<'div'>, 'title'> & {
  title?: string
  message?: string
  // Tone (neutral by default).
  main?: boolean
  danger?: boolean
  warn?: boolean
  success?: boolean
  // A spinner instead of the tone's icon.
  loading?: boolean
  // Plays the exit animation, then calls `onAfterLeave`.
  leaving?: boolean
  closeLabel?: string
  // Before the close button (e.g. a Button).
  action?: ReactNode
  onClose?: () => void
  onAfterLeave?: () => void
}

export function Toast({
  title,
  message,
  main,
  danger,
  warn,
  success,
  loading,
  leaving,
  closeLabel = 'Close',
  action,
  onClose,
  onAfterLeave,
  className,
  children,
  ...props
}: ToastProps) {
  const root = useRef<HTMLDivElement>(null)
  const afterLeave = useLatest(onAfterLeave)
  const icon = loading
    ? 'spinner'
    : danger
      ? 'danger'
      : warn
        ? 'warning'
        : success
          ? 'success'
          : main
            ? 'info'
            : undefined

  // getAnimations() flushes the styles, so it sees the transitions `.leaving`
  // just started; with reduced motion there are none and it resolves at once.
  useLayoutEffect(() => {
    if (!leaving || !root.current) return
    let active = true
    Promise.allSettled(root.current.getAnimations().map((animation) => animation.finished)).then(() => {
      if (active) afterLeave.current?.()
    })
    return () => {
      active = false
    }
  }, [leaving, afterLeave])

  return (
    <div
      ref={root}
      className={cx(
        'toast',
        main && 'main',
        danger && 'danger',
        warn && 'warn',
        success && 'success',
        loading && 'loading',
        leaving && 'leaving',
        className,
      )}
      role={danger ? 'alert' : 'status'}
      aria-atomic="true"
      {...props}
    >
      {icon && (
        <span className="toast_icon">
          <Icon name={icon} />
        </span>
      )}
      <div className="toast_content">
        {title && <p className="toast_title">{title}</p>}
        {message && <p className="toast_message">{message}</p>}
        {children}
      </div>
      {action}
      <Button
        className="toast_close"
        small
        soft
        aria-label={closeLabel}
        iconLeft={<Icon name="close" />}
        onClick={onClose}
      />
    </div>
  )
}
