// An important message. A status (polite live region), or an alert with
// `urgent`. Dismissing only calls `onDismiss`: the parent removes it.
import type { ComponentPropsWithRef, ReactNode } from 'react'
import { cx, type IconName } from '../../utils'
import { Icon } from '../_internal/Icon'
import { Media } from '../_internal/Media'

export type AnnouncementProps = Omit<ComponentPropsWithRef<'div'>, 'title'> & {
  title?: string
  // Image URL or node; replaces the tone's icon. `false` or `null` hides it.
  icon?: ReactNode
  // Buttons on the inline-end (under the text when narrow).
  actions?: ReactNode
  urgent?: boolean
  dismissible?: boolean
  dismissLabel?: string
  onDismiss?: () => void
  // Style.
  main?: boolean
  danger?: boolean
  warn?: boolean
  success?: boolean
  invert?: boolean
  // Appearance.
  plain?: boolean
  soft?: boolean
}

export function Announcement({
  title,
  icon,
  actions,
  urgent,
  dismissible,
  dismissLabel = 'Dismiss',
  onDismiss,
  main,
  danger,
  warn,
  success,
  invert,
  plain,
  soft,
  className,
  children,
  ...props
}: AnnouncementProps) {
  const toneIcon: IconName = danger ? 'danger' : warn ? 'warning' : success ? 'success' : 'info'

  return (
    <div
      className={cx(
        'announcement',
        main && 'main',
        danger && 'danger',
        warn && 'warn',
        success && 'success',
        invert && 'invert',
        plain && 'plain',
        soft && 'soft',
        className,
      )}
      role={urgent ? 'alert' : 'status'}
      {...props}
    >
      {icon !== false && icon !== null && (
        <span className="announcement_icon">
          {icon === undefined ? <Icon name={toneIcon} /> : <Media src={icon} />}
        </span>
      )}
      <div className="announcement_text">
        {title && <p className="announcement_title">{title}</p>}
        {children != null && children !== false && <div className="announcement_message">{children}</div>}
      </div>
      {actions && <div className="announcement_actions">{actions}</div>}
      {dismissible && (
        <button type="button" className="announcement_dismiss" aria-label={dismissLabel} onClick={onDismiss}>
          <Icon name="close" />
        </button>
      )}
    </div>
  )
}
