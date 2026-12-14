// A panel anchored to its trigger: notifications, filters, a small form…
// A top-layer `popover="auto"`: a click outside or Escape closes it (and
// another auto popover opening), the trigger's `popoverTarget` toggles it
// and puts it next in the Tab order. Kept next to the trigger by
// utils/anchor, flipped and shifted to stay in view. A non-modal dialog,
// named by its title.
import { useEffect, useId, useRef, type ComponentPropsWithRef, type ReactNode, type SyntheticEvent } from 'react'
import { anchor, cx } from '../../utils'
import { useControllable } from '../_internal/useControllable'
import { useMergedRef } from '../_internal/useMergedRef'
import { Button } from '../button/Button'
import { Heading } from '../heading/Heading'

// Props to spread on a custom trigger (a <button>).
export type PopoverTriggerProps = {
  popoverTarget: string
  'aria-haspopup': 'dialog'
  'aria-controls': string
  'aria-expanded': boolean
}

export type PopoverProps = Omit<ComponentPropsWithRef<'div'>, 'title' | 'onToggle'> & {
  title?: string
  subtitle?: string
  // Custom trigger, receiving the props to spread on it.
  trigger?: (props: PopoverTriggerProps, open: boolean) => ReactNode
  // Text of the default trigger (a Button), without `trigger`; also the
  // panel's name without a title.
  label?: string
  placement?: 'top' | 'bottom' | 'start' | 'end'
  align?: 'start' | 'center' | 'end'
  // Header end content (e.g. "Mark all as read").
  actions?: ReactNode
  footer?: ReactNode
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
}

export function Popover({
  title,
  subtitle,
  trigger,
  label,
  placement = 'bottom',
  align = 'start',
  actions,
  footer,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  id: idProp,
  ref,
  className,
  children,
  ...props
}: PopoverProps) {
  const [open, setOpen] = useControllable(openProp, defaultOpen, onOpenChange)
  const autoId = useId()
  const id = idProp ?? autoId
  const titleId = useId()
  const wrapper = useRef<HTMLSpanElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const setPanel = useMergedRef(panel, ref)
  // The trigger is the first element (the default Button otherwise).
  const triggerEl = () => (wrapper.current?.firstElementChild as HTMLElement | null) ?? null

  const triggerProps: PopoverTriggerProps = {
    popoverTarget: id,
    'aria-haspopup': 'dialog',
    'aria-controls': id,
    'aria-expanded': open,
  }

  // Opened or closed by the state.
  useEffect(() => {
    const node = panel.current
    if (!node || open === node.matches(':popover-open')) return
    if (open) node.showPopover({ source: triggerEl() ?? undefined })
    else node.hidePopover()
  }, [open])

  // Kept next to the trigger while open.
  useEffect(() => {
    const node = panel.current
    const target = triggerEl()
    if (!open || !node || !target) return
    return anchor(node, target, { placement, align, gap: 4 })
  }, [open, placement, align])

  // Opened or closed by the browser (trigger, light dismiss, Escape).
  const onToggle = (event: SyntheticEvent) => {
    const next = (event.nativeEvent as ToggleEvent).newState === 'open'
    setOpen(next)
    // If a controlled parent kept `open` true against light dismiss, re-sync the DOM.
    const node = panel.current
    if (openProp && !next && node && !node.matches(':popover-open')) {
      node.showPopover({ source: triggerEl() ?? undefined })
    }
  }

  return (
    <>
      <span ref={wrapper} className="popover_trigger">
        {trigger ? trigger(triggerProps, open) : <Button {...triggerProps}>{label}</Button>}
      </span>
      <div
        {...props}
        id={id}
        ref={setPanel}
        popover="auto"
        className={cx('popover', className)}
        role="dialog"
        aria-labelledby={title ? titleId : undefined}
        aria-label={title ? undefined : label}
        onToggle={onToggle}
      >
        {(title || actions) && (
          <Heading
            className="popover_header"
            level={3}
            title={title}
            subtitle={subtitle}
            titleId={titleId}
            right={actions}
          />
        )}
        <div className="popover_body">{children}</div>
        {footer && <div className="popover_footer">{footer}</div>}
      </div>
    </>
  )
}
