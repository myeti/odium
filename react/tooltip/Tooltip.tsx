// Wraps a trigger (hover / focus), or attaches to a `target` element and is
// controlled with `open` (e.g. chart data points). WCAG 1.4.13: hoverable,
// dismissible with Escape, shown on keyboard focus.
import { useEffect, useId, useRef, useState, type ComponentPropsWithRef, type ReactNode } from 'react'
import { anchor, cx, type Align, type Placement } from '../../utils'
import { useMergedRef } from '../_internal/useMergedRef'

export type TooltipProps = Omit<ComponentPropsWithRef<'div'>, 'content'> & {
  text?: string
  // Rich content; replaces `text`.
  content?: ReactNode
  placement?: Placement
  align?: Align
  // Controlled mode: the element to attach to, and whether it's shown.
  target?: HTMLElement | null
  open?: boolean
  // Delay before showing on hover, in ms.
  delay?: number
  children?: ReactNode
}

export function Tooltip({
  text,
  content,
  placement = 'top',
  align = 'center',
  target,
  open = false,
  delay = 200,
  id: idProp,
  ref,
  className,
  children,
  ...props
}: TooltipProps) {
  const autoId = useId()
  const id = idProp ?? autoId
  const trigger = useRef<HTMLSpanElement>(null)
  const popup = useRef<HTMLDivElement>(null)
  const setPopup = useMergedRef(popup, ref)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const [hovered, setHovered] = useState(false)
  const [triggerEl, setTriggerEl] = useState<HTMLElement | null>(null)
  const controlled = target !== undefined
  const anchorEl = controlled ? target : triggerEl
  const shown = (controlled ? open : hovered) && !!anchorEl

  // Track the described element without re-running on every parent render.
  useEffect(() => {
    if (controlled) return
    const sync = () => {
      const el = (trigger.current?.firstElementChild as HTMLElement | null) ?? trigger.current
      setTriggerEl((prev) => (prev === el ? prev : el))
    }
    sync()
    if (!trigger.current) return
    const observer = new MutationObserver(sync)
    observer.observe(trigger.current, { childList: true })
    return () => observer.disconnect()
  }, [controlled])

  useEffect(() => {
    if (controlled || !triggerEl) return
    const tokens = (triggerEl.getAttribute('aria-describedby') ?? '').split(' ').filter((t) => t && t !== id)
    triggerEl.setAttribute('aria-describedby', [...tokens, id].join(' '))
    return () => {
      const remaining = (triggerEl.getAttribute('aria-describedby') ?? '').split(' ').filter((t) => t && t !== id)
      if (remaining.length) triggerEl.setAttribute('aria-describedby', remaining.join(' '))
      else triggerEl.removeAttribute('aria-describedby')
    }
  }, [controlled, triggerEl, id])

  const show = (wait = delay) => {
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setHovered(true), wait)
  }
  const hide = () => {
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setHovered(false), 100)
  }
  const keep = () => clearTimeout(timer.current)

  useEffect(() => {
    const node = popup.current
    if (!node) return
    if (!shown || !anchorEl) {
      if (node.matches(':popover-open')) node.hidePopover()
      return
    }
    if (!node.matches(':popover-open')) node.showPopover()
    const release = anchor(node, anchorEl, { placement, align, gap: 6 })
    if (controlled) return release
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        clearTimeout(timer.current)
        setHovered(false)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      release()
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [shown, anchorEl, placement, align, controlled])

  useEffect(() => () => clearTimeout(timer.current), [])

  return (
    <>
      {!controlled && (
        <span
          ref={trigger}
          className="tooltip_trigger"
          onPointerEnter={() => show()}
          onPointerLeave={hide}
          onFocus={() => show(0)}
          onBlur={hide}
        >
          {children}
        </span>
      )}
      <div
        {...props}
        id={id}
        ref={setPopup}
        popover="manual"
        role="tooltip"
        className={cx('tooltip', className)}
        onPointerEnter={keep}
        onPointerLeave={hide}
      >
        {content ?? text}
      </div>
    </>
  )
}
