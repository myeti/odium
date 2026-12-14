// The trail to the current page: links in an ordered list, the last item
// being the current page. Separators are drawn in CSS, out of the accessible
// text. Beyond `max` items, the middle ones collapse into a "…" button that
// reveals them.
import { useEffect, useRef, useState, type ComponentPropsWithRef, type ElementType, type ReactNode } from 'react'
import { cx } from '../../utils'
import { Link } from '../_internal/Link'
import { Media } from '../_internal/Media'
import { useMainMenu } from '../main-menu/context'

export type BreadcrumbItem = {
  label: string
  to?: string
  // Image URL or node (e.g. an icon component).
  icon?: ReactNode
}

export type BreadcrumbProps = ComponentPropsWithRef<'nav'> & {
  items: readonly BreadcrumbItem[]
  // Items shown before collapsing: the first one and the last `max - 1`.
  max?: number
  // Accessible name of the navigation landmark.
  label?: string
  // Accessible name of the "…" button.
  moreLabel?: string
  // Router link component, receives `to` (e.g. react-router's Link).
  linkAs?: ElementType
}

type Entry = { item: BreadcrumbItem; index: number } | 'more'

export function Breadcrumb({
  items,
  max = 4,
  label = 'Breadcrumb',
  moreLabel = 'Show all items',
  linkAs,
  className,
  ...props
}: BreadcrumbProps) {
  const menu = useMainMenu()
  const list = useRef<HTMLOListElement>(null)
  const [expanded, setExpanded] = useState(false)
  const reveal = useRef(false)

  // Collapsed again on navigation (compare trail content, not array identity).
  const trailKey = items.map((item) => `${item.to ?? ''}\0${item.label}`).join('\n')
  const [previous, setPrevious] = useState(trailKey)
  if (previous !== trailKey) {
    setPrevious(trailKey)
    setExpanded(false)
  }

  // The focus goes to the first revealed link, not back to the page.
  useEffect(() => {
    if (!reveal.current) return
    reveal.current = false
    list.current?.querySelector<HTMLElement>('.breadcrumb_item:not(:first-child) a')?.focus()
  }, [expanded])

  const all: Entry[] = items.map((item, index) => ({ item, index }))
  const limit = Math.max(max, 2)
  const entries = expanded || all.length <= limit ? all : [all[0], 'more' as const, ...all.slice(-(limit - 1))]

  return (
    <nav className={cx('breadcrumb', className)} aria-label={label} {...props}>
      <ol ref={list} className="breadcrumb_list">
        {entries.map((entry) => (
          <li key={entry === 'more' ? 'more' : entry.index} className="breadcrumb_item">
            {entry === 'more' ? (
              <button
                type="button"
                className="breadcrumb_more"
                aria-label={moreLabel}
                onClick={() => {
                  reveal.current = true
                  setExpanded(true)
                }}
              >
                …
              </button>
            ) : (
              <Crumb item={entry.item} current={entry.index === items.length - 1} linkAs={linkAs ?? menu.linkAs} />
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

function Crumb({ item, current, linkAs }: { item: BreadcrumbItem; current: boolean; linkAs: ElementType }) {
  const content: ReactNode = (
    <>
      {item.icon && (
        <span className="breadcrumb_icon">
          <Media src={item.icon} />
        </span>
      )}
      <span className="breadcrumb_label">{item.label}</span>
    </>
  )
  const ariaCurrent = current ? ('page' as const) : undefined
  return item.to === undefined ? (
    <span className="breadcrumb_link" aria-current={ariaCurrent}>
      {content}
    </span>
  ) : (
    <Link to={item.to} as={linkAs} className="breadcrumb_link" aria-current={ariaCurrent}>
      {content}
    </Link>
  )
}
