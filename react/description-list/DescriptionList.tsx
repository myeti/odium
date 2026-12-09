// Label / value pairs: a <dl> of DescriptionItems.
import type { ComponentPropsWithRef, CSSProperties } from 'react'
import { cx } from '../../utils'

export type DescriptionListProps = ComponentPropsWithRef<'dl'> & {
  // Items laid in columns (one column on narrow containers).
  columns?: number
  // Each label beside its value.
  inline?: boolean
  // Rules between the items.
  divided?: boolean
}

export function DescriptionList({ columns, inline, divided, className, style, ...props }: DescriptionListProps) {
  return (
    <dl
      className={cx('description-list', inline && 'inline', divided && 'divided', className)}
      style={columns && columns > 1 ? ({ '--od-description-list-columns': columns, ...style } as CSSProperties) : style}
      {...props}
    />
  )
}
