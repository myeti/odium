// ARIA tabs (APG): roving tabindex, ←/→ following the reading direction,
// Home/End, automatic activation. Each <Tab> registers itself and renders its
// own panel; the tab list is rendered here, in the panels' document order.
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ComponentPropsWithRef,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import { cx } from '../../utils'
import { Media } from '../_internal/Media'
import { useControllable } from '../_internal/useControllable'
import { TabsContext, type TabEntry } from './context'

export type TabsProps = Omit<ComponentPropsWithRef<'div'>, 'onChange' | 'defaultValue'> & {
  // The active tab's `name`; defaults to the first enabled tab.
  value?: string
  defaultValue?: string
  onChange?: (name: string) => void
  // Accessible name of the tab list.
  label?: string
  // Segmented look, like ToggleInput.
  pills?: boolean
  // Tabs share the full width.
  stretch?: boolean
  // Keeps inactive panels' content mounted (hidden).
  keepMounted?: boolean
  // Next to the tab list, on the inline-end (actions…).
  right?: ReactNode
}

const byDocumentOrder = (a: TabEntry, b: TabEntry) =>
  a.el && b.el && a.el !== b.el ? (a.el.compareDocumentPosition(b.el) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1) : 0

export function Tabs({
  value,
  defaultValue,
  onChange,
  label,
  pills,
  stretch,
  keepMounted = false,
  right,
  className,
  children,
  ...props
}: TabsProps) {
  const [model, setModel] = useControllable<string | undefined>(
    value,
    defaultValue,
    onChange as (name?: string) => void,
  )
  const [entries, setEntries] = useState<TabEntry[]>([])
  const list = useRef<HTMLDivElement>(null)

  const register = useCallback((entry: TabEntry) => {
    setEntries((prev) => [...prev.filter((e) => e.tabId !== entry.tabId), entry])
    return () => setEntries((prev) => prev.filter((e) => e !== entry))
  }, [])

  // Registration follows effect order: sort by the panels' position so a tab
  // added later still lands in place.
  const tabs = useMemo(() => [...entries].sort(byDocumentOrder), [entries])
  // Before the tabs register (server rendering, first render), trust the given
  // value so its panel renders right away, as in Vue. Ignore disabled tabs.
  const active =
    tabs.length === 0 || tabs.some((t) => t.name === model && !t.disabled) ? model : tabs.find((t) => !t.disabled)?.name
  const context = useMemo(() => ({ active, keepMounted, register }), [active, keepMounted, register])

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!list.current || event.altKey || event.ctrlKey || event.metaKey) return
    const buttons = [...list.current.querySelectorAll<HTMLElement>('[role="tab"]:not(:disabled)')]
    const i = buttons.indexOf(event.target as HTMLElement)
    if (i === -1) return
    const rtl = getComputedStyle(list.current).direction === 'rtl'
    const step = event.key === 'ArrowRight' ? (rtl ? -1 : 1) : event.key === 'ArrowLeft' ? (rtl ? 1 : -1) : 0
    const next = step
      ? buttons[(i + step + buttons.length) % buttons.length]
      : event.key === 'Home'
        ? buttons[0]
        : event.key === 'End'
          ? buttons.at(-1)
          : undefined
    if (!next) return
    event.preventDefault()
    next.focus()
    // Automatic activation.
    next.click()
  }

  // The indicator slides to the active tab. It's absolutely positioned in the
  // scrolling list, so it scrolls with the tabs; the first placement isn't
  // animated.
  const [indicator, setIndicator] = useState({ left: 0, width: 0, animate: false })
  const resize = useRef<ResizeObserver>(undefined)
  const observed = useRef<HTMLElement>(undefined)

  // Named: the observer calls the function itself, not the variable.
  const measure = useCallback(function measure() {
    const tab = list.current?.querySelector<HTMLElement>('[aria-selected="true"]') ?? undefined
    // Re-measured when the list or the active tab resizes (fonts, labels…).
    if (tab !== observed.current && list.current) {
      resize.current ??= new ResizeObserver(() => measure())
      resize.current.disconnect()
      resize.current.observe(list.current)
      if (tab) resize.current.observe(tab)
      observed.current = tab
    }
    setIndicator((prev) => {
      if (!tab) return prev.width === 0 && !prev.animate ? prev : { left: 0, width: 0, animate: false }
      const left = tab.offsetLeft
      const width = tab.offsetWidth
      return prev.left === left && prev.width === width ? prev : { left, width, animate: prev.width > 0 }
    })
  }, [])

  useLayoutEffect(measure, [active, tabs, pills, stretch, measure])
  useEffect(() => () => resize.current?.disconnect(), [])

  return (
    <TabsContext value={context}>
      <div className={cx('tabs', pills && 'pills', stretch && 'stretch', className)} {...props}>
        <div className="tabs_header">
          <div ref={list} className="tabs_list" role="tablist" aria-label={label} onKeyDown={onKeyDown}>
            {tabs.map((tab) => (
              <button
                key={tab.tabId}
                id={tab.tabId}
                className={cx('tabs_tab', tab.name === active && 'active')}
                type="button"
                role="tab"
                aria-selected={tab.name === active}
                aria-controls={tab.panelId}
                tabIndex={tab.name === active ? 0 : -1}
                disabled={tab.disabled}
                onClick={() => setModel(tab.name)}
              >
                {tab.icon && (
                  <span className="tabs_icon">
                    <Media src={tab.icon} />
                  </span>
                )}
                <span className="tabs_label">{tab.title}</span>
                {tab.tag && <span className="tabs_tag">{tab.tag}</span>}
              </button>
            ))}
            <span
              className="tabs_indicator"
              aria-hidden="true"
              style={{
                left: `${indicator.left}px`,
                width: `${indicator.width}px`,
                transition: indicator.animate ? undefined : 'none',
              }}
            />
          </div>
          {right && <div className="tabs_right">{right}</div>}
        </div>
        {children}
      </div>
    </TabsContext>
  )
}
