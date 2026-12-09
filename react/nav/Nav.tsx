import type { ComponentPropsWithRef } from 'react'
import { cx } from '../../utils'

export type NavProps = ComponentPropsWithRef<'nav'> & { label?: string }

export function Nav({ label = 'Main navigation', className, children, ...props }: NavProps) {
  return (
    <nav className={cx('nav', className)} aria-label={label} {...props}>
      <ul className="nav_list">{children}</ul>
    </nav>
  )
}
