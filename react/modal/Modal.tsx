// A native <dialog> opened with showModal(): top layer, inert background
// (focus trap) and focus restored on close by the browser. Closes on Escape,
// on the close button and on a backdrop click (unless `persistent`) — or only
// through its own buttons when not `dismissible`.
import {
  useId,
  useLayoutEffect,
  useRef,
  type ComponentPropsWithRef,
  type MouseEvent,
  type ReactNode,
  type Ref,
} from 'react'
import { cx } from '../../utils'
import { Button } from '../button/Button'
import { Heading } from '../heading/Heading'
import { Icon } from '../_internal/Icon'
import { useControllable } from '../_internal/useControllable'

export type ModalProps = Omit<ComponentPropsWithRef<'dialog'>, 'title' | 'open'> & {
  // Controlled state. Omit to let the modal manage it, from `defaultOpen`.
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  title?: string
  subtitle?: string
  size?: 'default' | 'wide' | 'full'
  // `top`: offset from the top (default); `center`: vertically centered.
  placement?: 'top' | 'center'
  // Not closed by a backdrop click (Escape and the close button still work).
  persistent?: boolean
  // False: no close button, backdrop click or Escape; only the modal's own
  // buttons close it (e.g. Confirm).
  dismissible?: boolean
  closeLabel?: string
  // Before the title (e.g. a tone icon).
  icon?: ReactNode
  // Header content on the inline-end, before the close button.
  header?: ReactNode
  footer?: ReactNode
}

const assign = <T,>(ref: Ref<T> | undefined, value: T | null) => {
  if (typeof ref === 'function') ref(value)
  else if (ref) ref.current = value
}

export function Modal({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  title,
  subtitle,
  size = 'default',
  placement = 'top',
  persistent,
  dismissible = true,
  closeLabel = 'Close',
  icon,
  header,
  footer,
  className,
  children,
  ref,
  onCancel,
  onClose,
  onPointerDown,
  onClick,
  ...props
}: ModalProps) {
  const [open, setOpen] = useControllable(openProp, defaultOpen, onOpenChange)
  const titleId = useId()
  const dialog = useRef<HTMLDialogElement>(null)
  const previousFocus = useRef<HTMLElement | null>(null)
  const pressedOutside = useRef(false)

  useLayoutEffect(() => {
    const el = dialog.current
    if (!el) return
    if (open && !el.open) {
      previousFocus.current = document.activeElement as HTMLElement | null
      el.showModal()
      // React can't render `autofocus`: both implementations honor `data-autofocus`.
      el.querySelector<HTMLElement>('[data-autofocus]')?.focus()
    } else if (!open && el.open) {
      el.close()
    }
  }, [open])

  // Closing (rather than just removing) restores the focus.
  useLayoutEffect(() => {
    const el = dialog.current
    return () => {
      if (el?.open) el.close()
    }
  }, [])

  // A click on the ::backdrop targets the dialog, outside its box. Both ends of
  // the click must be outside, so selecting text past the edge doesn't close it.
  const outside = (event: MouseEvent) => {
    const el = dialog.current
    if (!el || event.target !== el) return false
    const r = el.getBoundingClientRect()
    return event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom
  }

  return (
    <dialog
      ref={(node) => {
        dialog.current = node
        assign(ref, node)
      }}
      className={cx('modal', size !== 'default' && size, placement === 'center' && 'center', className)}
      aria-labelledby={title ? titleId : undefined}
      {...props}
      // Escape: closed through the state, so a controlled `open` stays in charge.
      onCancel={(event) => {
        onCancel?.(event)
        event.preventDefault()
        if (dismissible) setOpen(false)
      }}
      onClose={(event) => {
        onClose?.(event)
        if (open) setOpen(false)
        // The browser restores the focus; this covers a focus lost in the meantime.
        const active = document.activeElement
        if ((!active || active === document.body) && previousFocus.current?.isConnected) previousFocus.current.focus()
        previousFocus.current = null
      }}
      onPointerDown={(event) => {
        onPointerDown?.(event)
        pressedOutside.current = outside(event)
      }}
      onClick={(event) => {
        onClick?.(event)
        if (dismissible && !persistent && pressedOutside.current && outside(event)) setOpen(false)
        pressedOutside.current = false
      }}
    >
      <Heading
        className="modal_header"
        level={2}
        title={title}
        subtitle={subtitle}
        titleId={titleId}
        left={icon}
        right={
          (header || dismissible) && (
            <>
              {header}
              {dismissible && (
                <Button
                  className="modal_close"
                  small
                  soft
                  aria-label={closeLabel}
                  iconLeft={<Icon name="close" />}
                  onClick={() => setOpen(false)}
                />
              )}
            </>
          )
        }
      />
      {children != null && children !== false && <div className="modal_body">{children}</div>}
      {footer && <footer className="modal_footer">{footer}</footer>}
    </dialog>
  )
}
