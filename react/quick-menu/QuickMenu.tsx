// "On this page": links to the page's headings, the one being read marked as
// the current location. Headings are collected from the Page body (or
// `target`) and kept up to date, unless `items` are given. Clicking scrolls
// below the sticky page header and moves the focus to the heading, without
// changing the URL (hash routers keep working).
import {
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentPropsWithRef,
  type CSSProperties,
  type MouseEvent,
} from 'react'
import {
  createQuickMenu,
  cx,
  observeHeadings,
  resolveRoot,
  type QuickMenuController,
  type QuickMenuItem,
} from '../../utils'

export type { QuickMenuItem }

export type QuickMenuProps = Omit<ComponentPropsWithRef<'nav'>, 'title'> & {
  // Explicit items, instead of collecting headings.
  items?: readonly QuickMenuItem[]
  // Where headings are collected: element or selector. Default: the Page body.
  target?: string | HTMLElement
  // Which elements are collected.
  selector?: string
  // Visible title, also the navigation landmark's name.
  title?: string
  onNavigate?: (id: string) => void
}

export function QuickMenu({
  items,
  target,
  selector = 'h2, h3',
  title = 'On this page',
  onNavigate,
  ref,
  className,
  ...props
}: QuickMenuProps) {
  const nav = useRef<HTMLElement | null>(null)
  const menu = useRef<QuickMenuController | null>(null)
  const [collected, setCollected] = useState<readonly QuickMenuItem[]>([])
  const [active, setActive] = useState<string | null>(null)
  const titleId = useId()

  const list = items ?? collected
  const current = useRef(list)
  const top = Math.min(...list.map((item) => item.level ?? 2))

  useEffect(() => {
    const controller = createQuickMenu(nav.current!, { items: () => current.current, onActive: setActive })
    menu.current = controller
    return () => controller.destroy()
  }, [])

  const collecting = !items
  useEffect(() => {
    if (!collecting) return
    return observeHeadings(resolveRoot(nav.current!, target), selector, setCollected, nav.current!)
  }, [collecting, target, selector])

  useEffect(() => {
    current.current = list
    menu.current?.refresh()
  }, [list])

  function go(event: MouseEvent, id: string) {
    // New tab, new window…: left to the browser.
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    menu.current?.go(id)
    onNavigate?.(id)
  }

  return (
    <nav
      ref={(node) => {
        nav.current = node
        if (typeof ref === 'function') ref(node)
        else if (ref) ref.current = node
      }}
      className={cx('quick-menu', className)}
      aria-labelledby={titleId}
      hidden={!list.length}
      {...props}
    >
      <div id={titleId} className="quick-menu_title">
        {title}
      </div>
      <ul className="quick-menu_list">
        {list.map((item) => {
          const depth = (item.level ?? 2) - top
          return (
            <li
              key={item.id}
              className="quick-menu_item"
              style={depth > 0 ? ({ '--od-quick-menu-depth': depth } as CSSProperties) : undefined}
            >
              <a
                className={cx('quick-menu_link', item.id === active && 'active')}
                href={`#${item.id}`}
                aria-current={item.id === active ? 'location' : undefined}
                onClick={(event) => go(event, item.id)}
              >
                {item.label}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
