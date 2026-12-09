// The `.input` box shared by every control:
//   [left] [icon] [main] [right] [extra]
// `extra` holds built-in addons (stepper, reveal toggle, select arrow…), at
// the edge.
import type { ComponentPropsWithRef, ReactNode } from 'react'
import { cx } from '../../utils'
import { Media } from './Media'

type InputBoxProps = ComponentPropsWithRef<'div'> & {
  icon?: ReactNode
  left?: ReactNode
  right?: ReactNode
  extra?: ReactNode
  valid?: boolean
  invalid?: boolean
  disabled?: boolean
  bare?: boolean
}

export function InputBox({
  icon,
  left,
  right,
  extra,
  valid,
  invalid,
  disabled,
  bare,
  className,
  children,
  ...props
}: InputBoxProps) {
  return (
    <div
      className={cx('input', valid && 'valid', invalid && 'invalid', disabled && 'disabled', bare && 'bare', className)}
      {...props}
    >
      {left && <span className="input_left">{left}</span>}
      {icon && (
        <span className="input_icon">
          <Media src={icon} />
        </span>
      )}
      <div className="input_main">{children}</div>
      {right && <span className="input_right">{right}</span>}
      {extra}
    </div>
  )
}
