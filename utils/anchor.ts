// Keeps a fixed-position popup (a top-layer popover) attached to its target:
// placed on the requested side, flipped to the opposite side when it doesn't
// fit, and shifted to stay inside the viewport. Returns a cleanup function.
//
// `start` / `end` follow the target's reading direction. Physical coordinates
// are only used for the inline style of a fixed element, after resolving it.

export type Placement = 'top' | 'bottom' | 'start' | 'end'
export type Align = 'start' | 'center' | 'end' | 'stretch'

export type AnchorOptions = {
  placement?: Placement
  // Alignment along the other axis. `stretch`: same width as the target.
  align?: Align
  // Space between the target and the popup, in px.
  gap?: number
  // Minimum space kept between the popup and the viewport's edges, in px.
  padding?: number
  // Called after each update with the side actually used (after flipping).
  onPlace?: (placement: Placement) => void
}

const opposite: Record<Placement, Placement> = { top: 'bottom', bottom: 'top', start: 'end', end: 'start' }

export function anchor(popup: HTMLElement, target: HTMLElement, options: AnchorOptions = {}): () => void {
  const { placement = 'bottom', align = 'stretch', gap = 4, padding = 8, onPlace } = options

  const update = () => {
    const rtl = getComputedStyle(target).direction === 'rtl'
    const rect = target.getBoundingClientRect()
    const vw = document.documentElement.clientWidth
    const vh = document.documentElement.clientHeight

    if (align === 'stretch' && (placement === 'top' || placement === 'bottom')) {
      popup.style.width = `${rect.width}px`
    }
    const width = popup.offsetWidth
    const height = popup.offsetHeight

    // Room on each physical side.
    const room = {
      top: rect.top - padding,
      bottom: vh - rect.bottom - padding,
      left: rect.left - padding,
      right: vw - rect.right - padding,
    }
    const physical = (p: Placement) =>
      p === 'start' ? (rtl ? 'right' : 'left') : p === 'end' ? (rtl ? 'left' : 'right') : p
    const size = (p: Placement) => (p === 'top' || p === 'bottom' ? height : width)

    // Flip when the requested side is too small and the opposite one is larger.
    let side = placement
    if (room[physical(side)] < size(side) + gap && room[physical(opposite[side])] > room[physical(side)]) {
      side = opposite[side]
    }
    const phys = physical(side)

    let top: number
    let left: number
    if (phys === 'top' || phys === 'bottom') {
      top = phys === 'bottom' ? rect.bottom + gap : rect.top - height - gap
      const start = rtl ? rect.right - width : rect.left
      const end = rtl ? rect.left : rect.right - width
      left = align === 'center' ? rect.left + (rect.width - width) / 2 : align === 'end' ? end : start
    } else {
      left = phys === 'right' ? rect.right + gap : rect.left - width - gap
      top =
        align === 'center' ? rect.top + (rect.height - height) / 2 : align === 'end' ? rect.bottom - height : rect.top
    }

    // Shift back inside the viewport (when it's known: hidden documents
    // report a 0 × 0 viewport). Pin the start edge inside if the popup is
    // larger than the viewport.
    if (vw > 0) left = Math.max(padding, Math.min(left, vw - width - padding))
    if (vh > 0) top = Math.max(padding, Math.min(top, vh - height - padding))

    popup.style.top = `${top}px`
    popup.style.left = `${left}px`
    popup.dataset.placement = side
    onPlace?.(side)
  }

  let frame = 0
  const schedule = () => {
    frame ||= requestAnimationFrame(() => {
      frame = 0
      update()
    })
  }

  update()
  // The popup's own size may change (content loaded, wrapped text…).
  const resize = new ResizeObserver(schedule)
  resize.observe(popup)
  resize.observe(target)
  addEventListener('scroll', schedule, { capture: true, passive: true })
  addEventListener('resize', schedule, { passive: true })
  return () => {
    cancelAnimationFrame(frame)
    resize.disconnect()
    removeEventListener('scroll', schedule, true)
    removeEventListener('resize', schedule)
  }
}
