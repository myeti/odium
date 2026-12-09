import type { ComponentPropsWithRef, CSSProperties } from 'react'
import { cx } from '../../utils'

export type GridItemProps = ComponentPropsWithRef<'div'> & {
  spanCols?: number
  spanRows?: number
  // Stays in view while the rest of the grid scrolls.
  sticky?: boolean
}

export function GridItem({ spanCols, spanRows, sticky, className, style, ...props }: GridItemProps) {
  return (
    <div
      className={cx('grid-item', sticky && 'sticky', className)}
      style={
        {
          ...(spanCols && { '--od-grid-item-cols': spanCols }),
          ...(spanRows && { '--od-grid-item-rows': spanRows }),
          ...style,
        } as CSSProperties
      }
      {...props}
    />
  )
}
