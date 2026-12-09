import type { ComponentPropsWithRef, CSSProperties } from 'react'
import { cx } from '../../utils'

export type GridProps = ComponentPropsWithRef<'div'> & { cols?: number }

export function Grid({ cols, className, style, ...props }: GridProps) {
  return (
    <div
      className={cx('grid', className)}
      style={{ ...(cols && { '--od-grid-cols': cols }), ...style } as CSSProperties}
      {...props}
    />
  )
}
