import type { ComponentPropsWithRef, CSSProperties } from 'react'
import { cx, gridItemStyle } from '../../utils'

export type GridItemProps = ComponentPropsWithRef<'div'> & {
  spanCols?: number
  spanRows?: number
  // Columns when the grid's container is at least 48rem / 64rem wide (each
  // inheriting the smaller). A span of 0 (any of the three) hides the item
  // at that width, where items sit side by side.
  spanColsMedium?: number
  spanColsLarge?: number
  // Stays in view while the rest of the grid scrolls.
  sticky?: boolean
}

export function GridItem({
  spanCols,
  spanRows,
  spanColsMedium,
  spanColsLarge,
  sticky,
  className,
  style,
  ...props
}: GridItemProps) {
  return (
    <div
      className={cx('grid-item', sticky && 'sticky', className)}
      style={
        {
          ...gridItemStyle({ cols: spanCols, rows: spanRows, medium: spanColsMedium, large: spanColsLarge }),
          ...style,
        } as CSSProperties
      }
      {...props}
    />
  )
}
