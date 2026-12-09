// A list of NotificationItems, or of NotificationGroups (nested lists).
import type { ComponentPropsWithRef, ReactNode } from 'react'
import { cx } from '../../utils'
import { Heading } from '../heading/Heading'

export type NotificationListProps = Omit<ComponentPropsWithRef<'div'>, 'title'> & {
  title?: string
  // The list's accessible name; defaults to the title.
  label?: string
  // Header content on the inline-end (e.g. "Mark all read").
  actions?: ReactNode
}

export function NotificationList({ title, label, actions, className, children, ...props }: NotificationListProps) {
  return (
    <div className={cx('notification-list', className)} {...props}>
      {(title || actions) && <Heading className="notification-list_header" level={3} title={title} right={actions} />}
      {/* role="list": `list-style: none` removes the semantics in Safari. */}
      <ul className="notification-list_items" role="list" aria-label={label || title}>
        {children}
      </ul>
    </div>
  )
}
