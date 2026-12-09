// One pair of a DescriptionList: the label and its value (`value` or
// children).
import type { ComponentPropsWithRef, ReactNode } from 'react'
import { cx } from '../../utils'

export type DescriptionItemProps = ComponentPropsWithRef<'div'> & {
  label?: ReactNode
  value?: string | number
}

export function DescriptionItem({ label, value, className, children, ...props }: DescriptionItemProps) {
  return (
    <div className={cx('description-item', className)} {...props}>
      <dt className="description-item_term">{label}</dt>
      <dd className="description-item_details">{children ?? value}</dd>
    </div>
  )
}
