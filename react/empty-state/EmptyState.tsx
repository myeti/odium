// Nothing to show yet: an icon, a title, a description (or children) and
// actions. The title isn't a heading, to keep the page outline intact.
import type { ComponentPropsWithRef, ReactNode } from 'react'
import { cx } from '../../utils'
import { Media } from '../_internal/Media'

export type EmptyStateProps = Omit<ComponentPropsWithRef<'div'>, 'title'> & {
  title?: string
  description?: string
  // Image URL or node (e.g. an icon).
  icon?: ReactNode
  actions?: ReactNode
  small?: boolean
}

export function EmptyState({
  title,
  description,
  icon,
  actions,
  small,
  className,
  children,
  ...props
}: EmptyStateProps) {
  const text = children ?? description
  return (
    <div className={cx('empty-state', small && 'small', className)} {...props}>
      {icon && (
        <span className="empty-state_icon">
          <Media src={icon} />
        </span>
      )}
      {title && <p className="empty-state_title">{title}</p>}
      {text && <div className="empty-state_description">{text}</div>}
      {actions && <div className="empty-state_actions">{actions}</div>}
    </div>
  )
}
