import type { ComponentPropsWithRef, ElementType } from 'react'
import { cx } from '../../utils'
import { Link } from '../_internal/Link'
import { Avatar } from '../avatar/Avatar'
import { useMainMenu } from '../main-menu/context'

export type UserCardProps = Omit<ComponentPropsWithRef<'a'>, 'children'> & {
  username: string
  email?: string
  // Image URL. Falls back to the username's initials.
  avatar?: string
  to?: string
  // Router link component, receives `to` (e.g. react-router's Link).
  linkAs?: ElementType
}

export function UserCard({ username, email, avatar, to, linkAs, className, ...props }: UserCardProps) {
  const menu = useMainMenu()

  return (
    <Link to={to} as={linkAs ?? menu.linkAs} className={cx('user-card', className)} {...props}>
      <Avatar className="user-card_avatar" name={username} src={avatar} decorative />
      <span className="user-card_text">
        <span className="user-card_name">{username}</span>
        {email && <span className="user-card_email">{email}</span>}
      </span>
    </Link>
  )
}
