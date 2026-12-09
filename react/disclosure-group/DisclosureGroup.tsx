import { useId, type ComponentPropsWithRef } from 'react'
import { cx } from '../../utils'
import { DisclosureGroupContext } from './context'

export type DisclosureGroupProps = ComponentPropsWithRef<'div'> & {
  // One open item at a time (an accordion): names the items' <details>.
  exclusive?: boolean
  // Explicit shared name (implies `exclusive`).
  name?: string
}

export function DisclosureGroup({ exclusive, name, className, children, ...props }: DisclosureGroupProps) {
  const id = useId()

  return (
    <DisclosureGroupContext value={name ?? (exclusive ? id : undefined)}>
      <div className={cx('disclosure-group', className)} {...props}>
        {children}
      </div>
    </DisclosureGroupContext>
  )
}
