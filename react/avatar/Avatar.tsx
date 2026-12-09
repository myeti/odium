// A picture, or the name's initials when there's none or it fails to load.
// Named by `name` (and its status), unless `decorative`: next to the visible
// name (UserCard…), it's hidden from assistive technology.
import { useState, type ComponentPropsWithRef } from 'react'
import { cx, initials } from '../../utils'

export type AvatarProps = ComponentPropsWithRef<'span'> & {
  name: string
  // Image URL.
  src?: string
  size?: 'small' | 'medium' | 'large' | 'xlarge'
  // Rounded square (organizations, teams).
  square?: boolean
  status?: 'online' | 'busy' | 'away' | 'offline'
  // Read after the name; default: the status.
  statusLabel?: string
  decorative?: boolean
}

export function Avatar({
  name,
  src,
  size = 'medium',
  square,
  status,
  statusLabel,
  decorative,
  className,
  children,
  ...props
}: AvatarProps) {
  // The URL that failed to load: a new one is tried again.
  const [failed, setFailed] = useState<string>()
  const label = status ? `${name} (${statusLabel ?? status})` : name

  return (
    <span
      className={cx('avatar', size !== 'medium' && size, square && 'square', className)}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : label}
      aria-hidden={decorative || undefined}
      {...props}
    >
      {src && failed !== src ? (
        <img className="avatar_image" src={src} alt="" onError={() => setFailed(src)} />
      ) : (
        <span className="avatar_initials" aria-hidden="true">
          {initials(name)}
        </span>
      )}
      {status && <span className={cx('avatar_status', status)} />}
      {/* E.g. a floating Badge. */}
      {children}
    </span>
  )
}
