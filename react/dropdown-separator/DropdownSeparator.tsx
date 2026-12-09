import type { ComponentPropsWithRef } from 'react'
import { cx } from '../../utils'

export type DropdownSeparatorProps = ComponentPropsWithRef<'div'>

export function DropdownSeparator({ className, ...props }: DropdownSeparatorProps) {
  return <div className={cx('dropdown_separator', className)} role="separator" {...props} />
}
