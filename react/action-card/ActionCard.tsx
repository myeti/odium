// The whole card is one link (`to`) or button: a single, large target.
import type { ComponentPropsWithRef, ElementType, ReactNode } from 'react'
import { cx } from '../../utils'
import { Icon } from '../_internal/Icon'
import { Link } from '../_internal/Link'
import { Media } from '../_internal/Media'
import { useMainMenu } from '../main-menu/context'

export type ActionCardProps = Omit<ComponentPropsWithRef<'button'>, 'title' | 'children'> & {
  title: string
  description?: string
  // Image URL or node (e.g. an icon component).
  icon?: ReactNode
  to?: string
  // Router link component, receives `to` (e.g. react-router's Link).
  linkAs?: ElementType
  // Style of the icon.
  main?: boolean
  danger?: boolean
  warn?: boolean
  success?: boolean
  invert?: boolean
}

export function ActionCard({
  title,
  description,
  icon,
  to,
  linkAs,
  main,
  danger,
  warn,
  success,
  invert,
  disabled,
  className,
  ...props
}: ActionCardProps) {
  const menu = useMainMenu()

  return (
    // A disabled link has no route: it renders as a disabled button.
    <Link
      to={disabled ? undefined : to}
      as={linkAs ?? menu.linkAs}
      fallback="button"
      className={cx(
        'action-card',
        main && 'main',
        danger && 'danger',
        warn && 'warn',
        success && 'success',
        invert && 'invert',
        className,
      )}
      {...(props as object)}
      {...(disabled && { disabled: true })}
    >
      {icon && (
        <span className="action-card_icon">
          <Media src={icon} />
        </span>
      )}
      <span className="action-card_text">
        <span className="action-card_title">{title}</span>
        {description && <span className="action-card_description">{description}</span>}
      </span>
      <span className="action-card_arrow">
        <Icon name="chevronRight" />
      </span>
    </Link>
  )
}
