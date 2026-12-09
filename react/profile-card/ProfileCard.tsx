import type { ComponentPropsWithRef, ReactNode } from 'react'
import { cx } from '../../utils'
import { Avatar } from '../avatar/Avatar'

export type ProfileCardProps = ComponentPropsWithRef<'article'> & {
  name: string
  role?: string
  // Image URL. Falls back to the name's initials.
  avatar?: string
  stats?: { label: string; value: ReactNode }[]
  actions?: ReactNode
}

export function ProfileCard({ name, role, avatar, stats, actions, className, children, ...props }: ProfileCardProps) {
  return (
    <article className={cx('profile-card', className)} {...props}>
      <div className="profile-card_header">
        <Avatar className="profile-card_avatar" name={name} src={avatar} decorative />
        <div className="profile-card_identity">
          <h3 className="profile-card_name">{name}</h3>
          {role && <p className="profile-card_role">{role}</p>}
        </div>
      </div>
      {children != null && children !== false && <div className="profile-card_body">{children}</div>}
      {!!stats?.length && (
        <dl className="profile-card_stats">
          {stats.map((stat) => (
            <div key={stat.label} className="profile-card_stat">
              <dt className="profile-card_stat-label">{stat.label}</dt>
              <dd className="profile-card_stat-value">{stat.value}</dd>
            </div>
          ))}
        </dl>
      )}
      {actions && <div className="profile-card_actions">{actions}</div>}
    </article>
  )
}
