// A status ("Paid") or a count (3, "99+"). `hiddenText` completes it for
// assistive technology only (a count on an icon button: "unread
// notifications").
import type { ComponentPropsWithRef } from 'react'
import { cx, toneClasses, type ToneProps } from '../../utils'

export type BadgeProps = ComponentPropsWithRef<'span'> &
  ToneProps & {
    // The text (or children).
    label?: string
    // A number, shown as `{max}+` beyond `max`.
    count?: number
    max?: number
    hiddenText?: string
    // Appearance: a border (the default has none).
    outline?: boolean
    dot?: boolean
    // On the top end corner of the positioned parent.
    floating?: boolean
  }

export function Badge(props: BadgeProps) {
  const {
    label,
    count,
    max = 99,
    hiddenText,
    outline,
    dot,
    floating,
    main,
    danger,
    warn,
    success,
    invert,
    soft,
    plain,
    className,
    children,
    ...rest
  } = props
  const text = count === undefined ? label : count > max ? `${max}+` : String(count)

  return (
    <span
      className={cx(
        'badge',
        ...toneClasses({ main, danger, warn, success, invert, soft, plain }),
        outline && 'outline',
        dot && 'dot',
        floating && 'floating',
        className,
      )}
      {...rest}
    >
      {children ?? text}
      {hiddenText && <span className="badge_hidden"> {hiddenText}</span>}
    </span>
  )
}
