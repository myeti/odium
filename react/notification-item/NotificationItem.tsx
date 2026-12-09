// A <li> in a NotificationList or NotificationGroup. With `to`, everything but
// the actions is a link, rendered with `linkAs` (or the MainMenu's, or <a>).
import type { ComponentPropsWithRef, ElementType, ReactNode } from 'react'
import { cx } from '../../utils'
import { Link } from '../_internal/Link'
import { Media } from '../_internal/Media'
import { useMainMenu } from '../main-menu/context'

export type NotificationItemProps = Omit<ComponentPropsWithRef<'li'>, 'title'> & {
  title: string
  // Replaced by `children` (phrasing content).
  message?: ReactNode
  // Displayed time ("5 min ago"), and its machine-readable value (ISO 8601).
  time?: string
  datetime?: string
  // Image URL, shown round.
  avatar?: string
  // Image URL or node (e.g. an icon component), when there's no avatar.
  icon?: ReactNode
  to?: string
  // Router link component, receives `to` (e.g. react-router's Link).
  linkAs?: ElementType
  actions?: ReactNode
  // Unread.
  new?: boolean
  // Stripe in the tone on the inline-start.
  important?: boolean
  // Style (of the stripe).
  main?: boolean
  success?: boolean
  warn?: boolean
  danger?: boolean
  // Announced before the title of a new item.
  newLabel?: string
}

export function NotificationItem({
  title,
  message,
  time,
  datetime,
  avatar,
  icon,
  to,
  linkAs,
  actions,
  new: isNew,
  important,
  main,
  success,
  warn,
  danger,
  newLabel = 'New',
  className,
  children,
  ...props
}: NotificationItemProps) {
  const menu = useMainMenu()
  const text = children ?? message

  return (
    <li
      className={cx(
        'notification-item',
        isNew && 'new',
        important && 'important',
        main && 'main',
        success && 'success',
        warn && 'warn',
        danger && 'danger',
        className,
      )}
      {...props}
    >
      <Link to={to} as={linkAs ?? menu.linkAs} className="notification-item_main">
        {(avatar || icon) && (
          <span className="notification-item_media">{avatar ? <img src={avatar} alt="" /> : <Media src={icon} />}</span>
        )}
        <span className="notification-item_text">
          <span className="notification-item_title">
            {isNew && <span className="notification-item_new">{newLabel}</span>} {title}
          </span>
          {text != null && text !== false && text !== '' && <span className="notification-item_message">{text}</span>}
          {time && (
            <time className="notification-item_time" dateTime={datetime}>
              {time}
            </time>
          )}
        </span>
        {isNew && <span className="notification-item_dot" aria-hidden="true" />}
      </Link>
      {actions && <div className="notification-item_actions">{actions}</div>}
    </li>
  )
}
