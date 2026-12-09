// An item of a NotificationList holding a nested list, named by its label.
import { useId, type ComponentPropsWithRef } from 'react'
import { cx } from '../../utils'

export type NotificationGroupProps = ComponentPropsWithRef<'li'> & {
  label: string
}

export function NotificationGroup({ label, className, children, ...props }: NotificationGroupProps) {
  const id = useId()

  return (
    <li className={cx('notification-group', className)} {...props}>
      <div id={id} className="notification-group_label">
        {label}
      </div>
      <ul className="notification-group_items" role="list" aria-labelledby={id}>
        {children}
      </ul>
    </li>
  )
}
