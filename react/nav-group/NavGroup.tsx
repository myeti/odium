import { useId, type ComponentPropsWithRef } from 'react'
import { cx } from '../../utils'

export type NavGroupProps = ComponentPropsWithRef<'li'> & { label: string }

export function NavGroup({ label, className, children, ...props }: NavGroupProps) {
  const id = useId()

  return (
    <li className={cx('nav-group', className)} {...props}>
      <span id={id} className="nav-group_label">
        {label}
      </span>
      <ul className="nav-group_list" aria-labelledby={id}>
        {children}
      </ul>
    </li>
  )
}
