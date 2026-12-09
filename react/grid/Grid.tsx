import type { ComponentPropsWithRef, CSSProperties } from 'react'
import { cx } from '../../utils'

export type GridProps = ComponentPropsWithRef<'div'> & {
  cols?: number
  // Takes the remaining height of a column (a screen page); rows share it.
  fill?: boolean
}

export function Grid({ cols, fill, className, style, ...props }: GridProps) {
  return (
    <div
      className={cx('grid', fill && 'fill', className)}
      style={{ ...(cols && { '--od-grid-cols': cols }), ...style } as CSSProperties}
      {...props}
    />
  )
}
