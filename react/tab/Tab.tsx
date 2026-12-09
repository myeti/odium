// One tab of <Tabs>: registers its button (rendered by Tabs) and renders its
// panel. The panel element is always there (so `aria-controls` always points
// to something); its content only while active, or with `keepMounted`.
import { useContext, useId, useLayoutEffect, useRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import { cx } from '../../utils'
import { TabsContext } from '../tabs/context'

export type TabProps = Omit<ComponentPropsWithoutRef<'div'>, 'title'> & {
  name: string
  title: string
  // Image URL or node (e.g. an icon component).
  icon?: ReactNode
  // Badge after the title (a count…).
  tag?: string
  disabled?: boolean
}

export function Tab({ name, title, icon, tag, disabled, className, children, ...props }: TabProps) {
  const tabs = useContext(TabsContext)
  const tabId = useId()
  const panelId = useId()
  const el = useRef<HTMLDivElement>(null)
  const register = tabs?.register
  const active = tabs?.active === name

  useLayoutEffect(
    () => register?.({ name, title, icon, tag, disabled, tabId, panelId, el: el.current }),
    [register, name, title, icon, tag, disabled, tabId, panelId],
  )

  return (
    <div
      id={panelId}
      ref={el}
      className={cx('tabs_panel', className)}
      role="tabpanel"
      aria-labelledby={tabId}
      tabIndex={0}
      hidden={!active}
      {...props}
    >
      {(active || tabs?.keepMounted) && children}
    </div>
  )
}
