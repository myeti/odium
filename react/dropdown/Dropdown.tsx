// Menu button (APG): a trigger toggling a `role="menu"` popup of
// DropdownItems. The popup is a top-layer popover (never clipped) kept next
// to the trigger by utils/anchor, flipped and shifted to stay in view.
// Keyboard: ↓/↑ on the trigger open on the first / last item; in the menu
// ↓/↑ (wrapping), Home/End, type-ahead; Escape closes and returns the focus,
// Tab closes and moves on. A click outside closes it.
import {
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  type ComponentPropsWithRef,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  type FocusEvent,
  type ReactNode,
} from 'react'
import { anchor, cx } from '../../utils'
import { Icon } from '../_internal/Icon'
import { useControllable } from '../_internal/useControllable'
import { Button } from '../button/Button'
import { DropdownContext } from './context'
import { useLatest } from '../_internal/useLatest'
import { useMergedRef } from '../_internal/useMergedRef'

// Props to spread on a custom trigger.
export type DropdownTriggerProps = {
  id: string
  'aria-haspopup': 'menu'
  'aria-expanded': boolean
  'aria-controls': string
  onClick: (event: MouseEvent<HTMLElement>) => void
  onKeyDown: (event: KeyboardEvent<HTMLElement>) => void
}

export type DropdownProps = ComponentPropsWithRef<'div'> & {
  // Custom trigger, receiving the props to spread on it.
  trigger?: (props: DropdownTriggerProps, open: boolean) => ReactNode
  // Text of the default trigger (a Button with a chevron), without `trigger`.
  label?: string
  placement?: 'top' | 'bottom' | 'start' | 'end'
  align?: 'start' | 'center' | 'end'
  // Accessible name of the menu; defaults to the trigger's.
  menuLabel?: string
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
}

type Target = 'menu' | 'first' | 'last'

const text = (item: HTMLElement) =>
  (item.querySelector('.dropdown_text')?.textContent ?? item.textContent ?? '').trim().toLowerCase()

export function Dropdown({
  trigger,
  label,
  placement = 'bottom',
  align = 'start',
  menuLabel,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  id: idProp,
  ref,
  className,
  children,
  onKeyDown,
  onPointerMove,
  onBlur,
  ...props
}: DropdownProps) {
  const [open, setOpen] = useControllable(openProp, defaultOpen, onOpenChange)
  const triggerId = useId()
  const autoMenuId = useId()
  const menuId = idProp ?? autoMenuId
  const wrapper = useRef<HTMLSpanElement>(null)
  const menu = useRef<HTMLDivElement>(null)
  const setMenu = useMergedRef(menu, ref)
  // Where the focus goes once open: the menu itself after a pointer click (no
  // item highlighted), an item when opened with the keyboard.
  const focusOnOpen = useRef<Target>('menu')
  const typed = useRef('')
  const typedTimer = useRef<ReturnType<typeof setTimeout>>(undefined)

  // The trigger is the first element (the default Button otherwise).
  const triggerEl = () => (wrapper.current?.firstElementChild as HTMLElement | null) ?? null
  const items = () => [...(menu.current?.querySelectorAll<HTMLElement>('[role^="menuitem"]') ?? [])]

  const focus = (target: Target) => {
    const list = items()
    const item = target === 'first' ? list[0] : target === 'last' ? list.at(-1) : undefined
    ;(item ?? menu.current)?.focus()
  }

  const show = (target: Target) => {
    if (open) return focus(target)
    focusOnOpen.current = target
    setOpen(true)
  }

  const close = (returnFocus = true) => {
    if (!open) return
    // Synchronously, so Tab then moves on from the trigger.
    if (returnFocus) triggerEl()?.focus()
    setOpen(false)
  }
  // Stable for the items' context and the outside-click listener.
  const closeRef = useLatest(close)
  const context = useMemo(() => ({ close: (returnFocus?: boolean) => closeRef.current(returnFocus) }), [closeRef])

  const triggerProps: DropdownTriggerProps = {
    id: triggerId,
    'aria-haspopup': 'menu',
    'aria-expanded': open,
    'aria-controls': menuId,
    onClick: (event) => {
      if (open) return close()
      // `detail` is 0 for a click from the keyboard (Enter, Space).
      show(event.detail === 0 ? 'first' : 'menu')
    },
    onKeyDown: (event) => {
      if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
      event.preventDefault()
      show(event.key === 'ArrowDown' ? 'first' : 'last')
    },
  }

  // Type-ahead: focuses the next item starting with the typed characters.
  const typeahead = (char: string, list: HTMLElement[], i: number) => {
    clearTimeout(typedTimer.current)
    typedTimer.current = setTimeout(() => (typed.current = ''), 500)
    typed.current += char.toLowerCase()
    // A new search starts after the current item; a longer one includes it.
    const from = typed.current.length === 1 ? i + 1 : Math.max(i, 0)
    const ordered = [...list.slice(from), ...list.slice(0, from)]
    ordered.find((item) => text(item).startsWith(typed.current))?.focus()
  }

  const onMenuKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event)
    if (event.defaultPrevented) return
    const list = items()
    const i = list.indexOf(document.activeElement as HTMLElement)
    const go = (index: number) => {
      event.preventDefault()
      list[(index + list.length) % list.length]?.focus()
    }
    switch (event.key) {
      case 'ArrowDown':
        return go(i + 1)
      case 'ArrowUp':
        return go(i === -1 ? -1 : i - 1)
      case 'Home':
        return go(0)
      case 'End':
        return go(-1)
      case 'Escape':
        event.preventDefault()
        return close()
      case 'Tab':
        return close()
      case ' ':
        // Links don't activate with Space.
        if ((event.target as HTMLElement).tagName === 'A') {
          event.preventDefault()
          ;(event.target as HTMLElement).click()
        }
        return
      default:
        if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) typeahead(event.key, list, i)
    }
  }

  // The pointer moves the focus, so the keyboard continues from there.
  const onMenuPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(event)
    const item = (event.target as Element).closest<HTMLElement>('[role^="menuitem"]')
    if (item && item !== document.activeElement) item.focus({ preventScroll: true })
  }

  const onMenuBlur = (event: FocusEvent<HTMLDivElement>) => {
    onBlur?.(event)
    const to = event.relatedTarget as Node | null
    if (to && !menu.current?.contains(to) && !wrapper.current?.contains(to)) close(false)
  }

  useLayoutEffect(() => {
    const node = menu.current
    const target = triggerEl()
    if (!node) return
    if (!open || !target) {
      if (node.matches(':popover-open')) node.hidePopover()
      return
    }
    const opening = !node.matches(':popover-open')
    if (opening) node.showPopover()
    const release = anchor(node, target, { placement, align, gap: 4 })
    const onOutside = (event: globalThis.PointerEvent) => {
      const t = event.target as Node
      if (!node.contains(t) && !wrapper.current?.contains(t)) closeRef.current(false)
    }
    document.addEventListener('pointerdown', onOutside, true)
    if (opening) focus(focusOnOpen.current)
    focusOnOpen.current = 'menu'
    return () => {
      release()
      document.removeEventListener('pointerdown', onOutside, true)
    }
    // Placed again when these change only; `focus` reads the current items.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, placement, align])

  useEffect(() => () => clearTimeout(typedTimer.current), [])

  return (
    <DropdownContext value={context}>
      <span ref={wrapper} className="dropdown_trigger">
        {trigger ? (
          // The handlers it receives use refs when called, not during render.
          // eslint-disable-next-line react-hooks/refs
          trigger(triggerProps, open)
        ) : (
          <Button
            {...triggerProps}
            iconRight={
              <span className="dropdown_chevron">
                <Icon name="chevronDown" />
              </span>
            }
          >
            {label}
          </Button>
        )}
      </span>
      <div
        {...props}
        id={menuId}
        ref={setMenu}
        popover="manual"
        className={cx('dropdown', className)}
        role="menu"
        tabIndex={-1}
        aria-label={menuLabel}
        aria-labelledby={menuLabel ? undefined : triggerId}
        onKeyDown={onMenuKeyDown}
        onPointerMove={onMenuPointerMove}
        onBlur={onMenuBlur}
      >
        {children}
      </div>
    </DropdownContext>
  )
}
