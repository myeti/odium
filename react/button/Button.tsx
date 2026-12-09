// A <button type="button"> (pass `type="submit"` in forms), or a link with
// `to`, rendered with `linkAs` (or the MainMenu's, or a plain <a>).
import type { ComponentPropsWithRef, ElementType, ReactNode } from 'react'
import { cx } from '../../utils'
import { Link } from '../_internal/Link'
import { Media } from '../_internal/Media'
import { useMainMenu } from '../main-menu/context'

export type ButtonProps = ComponentPropsWithRef<'button'> & {
  to?: string
  // Router link component, receives `to` (e.g. react-router's Link).
  linkAs?: ElementType
  // Image URL or node (e.g. an icon component).
  iconLeft?: ReactNode
  iconRight?: ReactNode
  // Style.
  main?: boolean
  danger?: boolean
  warn?: boolean
  success?: boolean
  invert?: boolean
  // Appearance.
  plain?: boolean
  soft?: boolean
  // Corners.
  round?: boolean
  // Size.
  small?: boolean
}

export function Button({
  to,
  linkAs,
  iconLeft,
  iconRight,
  main,
  danger,
  warn,
  success,
  invert,
  plain,
  soft,
  round,
  small,
  disabled,
  className,
  children,
  ...props
}: ButtonProps) {
  const menu = useMainMenu()

  return (
    // A disabled link has no route: it renders as a disabled button.
    <Link
      to={disabled ? undefined : to}
      as={linkAs ?? menu.linkAs}
      fallback="button"
      className={cx(
        'button',
        main && 'main',
        danger && 'danger',
        warn && 'warn',
        success && 'success',
        invert && 'invert',
        plain && 'plain',
        soft && 'soft',
        round && 'round',
        small && 'small',
        className,
      )}
      {...(props as object)}
      {...(disabled && { disabled: true })}
    >
      {iconLeft && (
        <span className="button_icon">
          <Media src={iconLeft} />
        </span>
      )}
      {children != null && children !== false && children !== '' && <span className="button_label">{children}</span>}
      {iconRight && (
        <span className="button_icon">
          <Media src={iconRight} />
        </span>
      )}
    </Link>
  )
}
