// A menu entry. With nested NavItems (children) it becomes a toggle for its
// sub-items, open by default when one of them is the current page.
import { useEffect, useId, useRef, type ComponentPropsWithRef, type ReactNode } from 'react'
import { cx } from '../../utils'
import { Icon } from '../_internal/Icon'
import { Link } from '../_internal/Link'
import { Media } from '../_internal/Media'
import { useControllable } from '../_internal/useControllable'
import { useLatest } from '../_internal/useLatest'
import { useMergedRef } from '../_internal/useMergedRef'
import { useMainMenu } from '../main-menu/context'

export type NavItemProps = Omit<ComponentPropsWithRef<'li'>, 'title' | 'onClick'> & {
  title: string
  subtitle?: string
  // Image URL or node (e.g. an icon component).
  icon?: ReactNode
  // Route. Without it, the item renders as a <button>.
  to?: string
  tag?: string
  active?: boolean
  onClick?: () => void
  // Sub-items shown (with children).
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
}

export function NavItem({
  title,
  subtitle,
  icon,
  to,
  tag,
  active,
  onClick,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  className,
  children,
  ref,
  ...props
}: NavItemProps) {
  const { retracted, linkAs, expand } = useMainMenu()
  const [open, setOpen] = useControllable(openProp, defaultOpen, onOpenChange)
  const parent = children != null && children !== false
  const childrenId = useId()
  const root = useRef<HTMLLIElement>(null)
  const setRoot = useMergedRef(root, ref)

  // Opens when a sub-item becomes current (at load, once the router has marked
  // it, or after a navigation), not while one stays current: a parent closed
  // by hand stays closed.
  const openOnCurrent = useLatest(() => setOpen(true))
  useEffect(() => {
    if (parent && active) openOnCurrent.current()
  }, [parent, active, openOnCurrent])

  useEffect(() => {
    const node = root.current
    if (!parent || !node) return
    let had = false
    const check = () => {
      const has = !!node.querySelector('.nav-item_children :is(.active, [aria-current="page"])')
      if (has && !had) openOnCurrent.current()
      had = has
    }
    check()
    const observer = new MutationObserver(check)
    observer.observe(node, { subtree: true, attributes: true, attributeFilter: ['class', 'aria-current'] })
    return () => observer.disconnect()
  }, [parent, openOnCurrent])

  const toggle = () => {
    // In a retracted menu, the sub-items need the expanded menu.
    if (retracted) {
      expand()
      setOpen(true)
    } else {
      setOpen(!open)
    }
    onClick?.()
  }

  const content = (
    <>
      {icon && (
        <span className="nav-item_icon">
          <Media src={icon} />
        </span>
      )}
      <span className="nav-item_text">
        <span className="nav-item_title">{title}</span>
        {subtitle && <span className="nav-item_subtitle">{subtitle}</span>}
      </span>
      {tag && <span className="nav-item_tag">{tag}</span>}
    </>
  )

  return (
    <li ref={setRoot} className={cx('nav-item', parent && open && 'open', className)} {...props}>
      {parent ? (
        <button
          className={cx('nav-item_link', active && 'active')}
          type="button"
          aria-expanded={open}
          aria-controls={childrenId}
          aria-current={active ? 'page' : undefined}
          title={retracted ? title : undefined}
          onClick={toggle}
        >
          {content}
          <span className="nav-item_chevron">
            <Icon name="chevronDown" />
          </span>
        </button>
      ) : (
        <Link
          to={to}
          as={linkAs}
          fallback="button"
          className={cx('nav-item_link', active && 'active')}
          title={retracted ? title : undefined}
          aria-current={active ? 'page' : undefined}
          onClick={onClick}
        >
          {content}
        </Link>
      )}
      {parent && (
        <ul id={childrenId} className="nav-item_children" hidden={!open}>
          {children}
        </ul>
      )}
    </li>
  )
}
