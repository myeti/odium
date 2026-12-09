// With `to`, the title is a link stretched over the whole row; the actions
// stay clickable above it.
import type { ComponentPropsWithRef, ElementType, ReactNode } from 'react'
import { cx, initials } from '../../utils'
import { Link } from '../_internal/Link'
import { Media } from '../_internal/Media'
import { useMainMenu } from '../main-menu/context'

export type ListItemProps = Omit<ComponentPropsWithRef<'li'>, 'title'> & {
  title: string
  subtitle?: string
  // Image URL or node (e.g. an icon component).
  icon?: ReactNode
  // Image URL, or `true` for the title's initials.
  avatar?: true | string
  // Replaces the icon / avatar.
  leading?: ReactNode
  // Trailing text (date, amount, status…).
  meta?: string
  // Buttons on the inline-end, above the row link.
  actions?: ReactNode
  to?: string
  // Router link component, receives `to` (e.g. react-router's Link).
  linkAs?: ElementType
  selected?: boolean
}

export function ListItem({
  title,
  subtitle,
  icon,
  avatar,
  leading,
  meta,
  actions,
  to,
  linkAs,
  selected,
  className,
  children,
  ...props
}: ListItemProps) {
  const menu = useMainMenu()

  return (
    <li className={cx('list-item', selected && 'selected', className)} aria-current={selected || undefined} {...props}>
      {leading || (icon && !avatar) ? (
        <span className="list-item_leading">{leading ?? <Media src={icon} />}</span>
      ) : (
        avatar && (
          <span className="list-item_avatar">
            {typeof avatar === 'string' ? (
              <img src={avatar} alt="" />
            ) : (
              <span aria-hidden="true">{initials(title)}</span>
            )}
          </span>
        )
      )}
      <span className="list-item_text">
        <span className="list-item_title">
          {to ? (
            <Link to={to} as={linkAs ?? menu.linkAs} className="list-item_link">
              {title}
            </Link>
          ) : (
            title
          )}
        </span>
        {subtitle && <span className="list-item_subtitle">{subtitle}</span>}
        {children}
      </span>
      {meta && <span className="list-item_meta">{meta}</span>}
      {actions && <span className="list-item_actions">{actions}</span>}
    </li>
  )
}
