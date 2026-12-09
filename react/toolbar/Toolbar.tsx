// Controls at the start (children), actions at the end (`end`). Named with
// `label`, it's a group for assistive technology. Not an ARIA `toolbar`: its
// controls stay in the Tab order (inputs need the arrow keys).
import type { ComponentPropsWithRef, ReactNode } from 'react'
import { cx } from '../../utils'

export type ToolbarProps = ComponentPropsWithRef<'div'> & {
  label?: string
  end?: ReactNode
  small?: boolean
}

export function Toolbar({ label, end, small, className, children, ...props }: ToolbarProps) {
  return (
    <div
      className={cx('toolbar', small && 'small', className)}
      role={label ? 'group' : undefined}
      aria-label={label}
      {...props}
    >
      {children && <div className="toolbar_start">{children}</div>}
      {end && <div className="toolbar_end">{end}</div>}
    </div>
  )
}
