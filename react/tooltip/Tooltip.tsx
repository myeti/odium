// Wraps a trigger (hover / focus), or attaches to a `target` element and is
// controlled with `open` (e.g. chart data points). WCAG 1.4.13: hoverable,
// dismissible with Escape, shown on keyboard focus.
import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { anchor, type Align, type Placement } from '../../utils'

export type TooltipProps = {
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
  children,
}: TooltipProps) {
  const id = useId()
  const trigger = useRef<HTMLSpanElement>(null)
  const popup = useRef<HTMLDivElement>(null)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const [hovered, setHovered] = useState(false)
  const [triggerEl, setTriggerEl] = useState<HTMLElement | null>(null)
  const controlled = target !== undefined
  const anchorEl = controlled ? target : triggerEl
  const shown = (controlled ? open : hovered) && !!anchorEl

  // The described element: the trigger's first element.
  useEffect(() => {
    if (controlled) return
    const el = (trigger.current?.firstElementChild as HTMLElement | null) ?? trigger.current
    setTriggerEl(el)
    if (!el) return
    const tokens = (el.getAttribute('aria-describedby') ?? '').split(' ').filter((t) => t && t !== id)
    el.setAttribute('aria-describedby', [...tokens, id].join(' '))
    return () => el.setAttribute('aria-describedby', tokens.join(' '))
  }, [controlled, id, children])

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
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setHovered(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      release()
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [shown, anchorEl, placement, align])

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
        id={id}
        ref={popup}
        popover="manual"
        role="tooltip"
        className="tooltip"
        onPointerEnter={keep}
        onPointerLeave={hide}
      >
        {content ?? text}
      </div>
    </>
  )
}
