// From `tablet` up: a side menu, retractable to a rail. Below: an off-canvas
// drawer, opened by the PageHeader's menu button (utils/main-menu), closed by
// Escape, a pointer outside it, its own toggle or following one of its links.
import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ComponentPropsWithRef,
  type ElementType,
  type MouseEvent,
  type ReactNode,
} from 'react'
import { cx, drawerQuery, mainMenuDrawer } from '../../utils'
import { MainMenuContext } from './context'
import { useControllable } from '../_internal/useControllable'
import { useLatest } from '../_internal/useLatest'
import { useMergedRef } from '../_internal/useMergedRef'

export type MainMenuProps = ComponentPropsWithRef<'aside'> & {
  header?: ReactNode
  footer?: ReactNode
  // Controlled state. Omit to let the menu manage it, from `defaultRetracted`.
  retracted?: boolean
  defaultRetracted?: boolean
  onRetractedChange?: (retracted: boolean) => void
  toggleLabel?: string
  // Router link component used by NavItem and UserCard (e.g. react-router's Link).
  linkAs?: ElementType
  // Full height against the viewport edge, instead of a floating panel.
  attached?: boolean
}

export function MainMenu({
  header,
  footer,
  children,
  retracted: controlled,
  defaultRetracted = false,
  onRetractedChange,
  toggleLabel = 'Toggle menu',
  linkAs = 'a',
  attached,
  className,
  id,
  ref,
  onClick: onClickProp,
  ...props
}: MainMenuProps) {
  const [retracted, setRetracted] = useControllable(controlled, defaultRetracted, onRetractedChange)
  const autoId = useId()
  const menuId = id ?? autoId
  const root = useRef<HTMLElement>(null)
  const setRoot = useMergedRef(root, ref)

  // Client only: matchMedia doesn't exist during server rendering.
  const [small, setSmall] = useState(false)
  const drawer = useSyncExternalStore(mainMenuDrawer.subscribe, mainMenuDrawer.get, mainMenuDrawer.initial)
  // A drawer is never a rail.
  const rail = retracted && !small

  // Read live by the handlers: the viewport may have changed since the last
  // `change` event.
  const isSmall = () => matchMedia(drawerQuery).matches

  const toggle = () => {
    if (isSmall()) mainMenuDrawer.close(true)
    else setRetracted(!retracted)
  }
  // Latest setter, so the context and listeners don't change on every render.
  const set = useLatest(setRetracted)

  const context = useMemo(() => ({ retracted: rail, linkAs, expand: () => set.current(false) }), [rail, linkAs, set])

  useEffect(() => mainMenuDrawer.register(menuId), [menuId])

  useEffect(() => {
    const media = matchMedia(drawerQuery)
    const onMedia = () => {
      setSmall(media.matches)
      if (!media.matches) mainMenuDrawer.close()
    }
    onMedia()
    media.addEventListener('change', onMedia)
    return () => media.removeEventListener('change', onMedia)
  }, [])

  // The open drawer: the focus moves into it; a pointer outside it or Escape
  // closes it.
  const open = drawer.open
  useEffect(() => {
    if (!open || !isSmall()) return
    root.current?.querySelector<HTMLElement>('.main-menu_body :is(a[href], button:not(:disabled))')?.focus()
    const onPointerDown = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) mainMenuDrawer.close()
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') mainMenuDrawer.close(true)
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  // Following a link navigates away from the drawer.
  const onClick = (event: MouseEvent<HTMLElement>) => {
    onClickProp?.(event)
    if (isSmall() && (event.target as Element).closest('a[href]')) mainMenuDrawer.close()
  }

  return (
    <MainMenuContext value={context}>
      <aside
        ref={setRoot}
        id={menuId}
        className={cx('main-menu', rail && 'retracted', attached && 'attached', drawer.open && 'open', className)}
        {...props}
        onClick={onClick}
      >
        <button
          className="main-menu_toggle"
          type="button"
          aria-label={toggleLabel}
          aria-expanded={small ? drawer.open : !retracted}
          aria-controls={menuId}
          onClick={toggle}
        >
          <svg className="main-menu_toggle-icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
            <path
              d="M10 3.5 5.5 8l4.5 4.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        {header && <div className="main-menu_header">{header}</div>}
        <div className="main-menu_body">{children}</div>
        {footer && <div className="main-menu_footer">{footer}</div>}
      </aside>
    </MainMenuContext>
  )
}
