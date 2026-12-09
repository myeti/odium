import type { ComponentPropsWithRef } from 'react'
import { cx } from '../../utils'

export type ListProps = ComponentPropsWithRef<'ul'> & {
  // Separators between items.
  divided?: boolean
  // Rows highlight on hover.
  interactive?: boolean
  compact?: boolean
}

export function List({ divided, interactive, compact, className, ...props }: ListProps) {
  return (
    // role="list": Safari drops the list semantics with `list-style: none`.
    <ul
      className={cx('list', divided && 'divided', interactive && 'interactive', compact && 'compact', className)}
      role="list"
      {...props}
    />
  )
}
