// A caption above a group of items. Not an item: skipped by the keyboard.
import type { ComponentPropsWithRef } from 'react'
import { cx } from '../../utils'

export type DropdownLabelProps = ComponentPropsWithRef<'div'>

export function DropdownLabel({ className, ...props }: DropdownLabelProps) {
  return <div className={cx('dropdown_label', className)} role="presentation" {...props} />
}
