// A native <details>: keyboard and screen reader support come with it.
// `open` follows the element through its `toggle` event, so a closed
// sibling of an exclusive group (`name`) reports the change too.
import type { ComponentPropsWithRef, ReactNode } from 'react'
import { cx } from '../../utils'
import { Icon } from '../_internal/Icon'
import { useControllable } from '../_internal/useControllable'
import { useDisclosureGroup } from '../disclosure-group/context'

export type DisclosureProps = Omit<ComponentPropsWithRef<'details'>, 'title' | 'open' | 'onToggle'> & {
  title: ReactNode
  subtitle?: string
  // Shared by exclusive items: opening one closes the others.
  name?: string
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
}

export function Disclosure({
  title,
  subtitle,
  name,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  className,
  children,
  ...props
}: DisclosureProps) {
  const [open, setOpen] = useControllable(openProp, defaultOpen, onOpenChange)
  const group = useDisclosureGroup()

  return (
    <details
      className={cx('disclosure', className)}
      open={open}
      name={name ?? group}
      onToggle={(e) => {
        const next = e.currentTarget.open
        if (next !== open) setOpen(next)
      }}
      {...props}
    >
      <summary className="disclosure_summary">
        <span className="disclosure_chevron">
          <Icon name="chevronRight" />
        </span>
        <span className="disclosure_text">
          <span className="disclosure_title">{title}</span>
          {subtitle && <span className="disclosure_subtitle">{subtitle}</span>}
        </span>
      </summary>
      <div className="disclosure_body">{children}</div>
    </details>
  )
}
