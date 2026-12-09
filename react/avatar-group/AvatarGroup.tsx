// Overlapping avatars; beyond `max`, a "+N" counter naming how many more.
import type { ComponentPropsWithRef } from 'react'
import { cx } from '../../utils'
import { Avatar } from '../avatar/Avatar'

export type AvatarGroupProps = ComponentPropsWithRef<'ul'> & {
  items: readonly { name: string; src?: string }[]
  // Avatars shown, the counter included.
  max?: number
  size?: 'small' | 'medium' | 'large'
  // Accessible name of the list.
  label?: string
  // Accessible name of the counter, `{count}` being replaced.
  moreLabel?: string
}

export function AvatarGroup({
  items,
  max = 5,
  size = 'medium',
  label,
  moreLabel = '{count} more',
  className,
  ...props
}: AvatarGroupProps) {
  const shown = items.length > max ? items.slice(0, Math.max(max - 1, 0)) : items
  const more = items.length - shown.length

  return (
    <ul className={cx('avatar-group', size !== 'medium' && size, className)} aria-label={label} {...props}>
      {shown.map((item, i) => (
        <li key={i}>
          <Avatar name={item.name} src={item.src} />
        </li>
      ))}
      {more > 0 && (
        <li>
          <span className="avatar avatar-group_more" role="img" aria-label={moreLabel.replace('{count}', String(more))}>
            <span className="avatar_initials" aria-hidden="true">
              +{more}
            </span>
          </span>
        </li>
      )}
    </ul>
  )
}
