// One tab of <Tabs>: registers its button (rendered by Tabs) and renders its
// panel. The panel element is always there (so `aria-controls` always points
// to something); its content only while active, or with `keepMounted`.
import { useContext, useId, useLayoutEffect, useRef, type ComponentPropsWithRef, type ReactNode } from 'react'
import { cx } from '../../utils'
import { useLatest } from '../_internal/useLatest'
import { useMergedRef } from '../_internal/useMergedRef'
import { TabsContext } from '../tabs/context'

export type TabProps = Omit<ComponentPropsWithRef<'div'>, 'title'> & {
  name: string
  title: string
  // Image URL or node (e.g. an icon component).
  icon?: ReactNode
  // Badge after the title (a count…).
  tag?: string
  disabled?: boolean
}

export function Tab({ name, title, icon, tag, disabled, id: idProp, ref, className, children, ...props }: TabProps) {
  const tabs = useContext(TabsContext)
  const tabId = useId()
  const autoPanelId = useId()
  const panelId = idProp ?? autoPanelId
  const el = useRef<HTMLDivElement>(null)
  const setEl = useMergedRef(el, ref)
  const iconRef = useLatest(icon)
  const iconKey = typeof icon === 'string' || icon == null ? icon : true
  const register = tabs?.register
  const active = tabs?.active === name

  useLayoutEffect(
    () => register?.({ name, title, icon: iconRef.current, tag, disabled, tabId, panelId, el: el.current }),
    [register, name, title, iconKey, iconRef, tag, disabled, tabId, panelId],
  )

  return (
    <div
      {...props}
      id={panelId}
      ref={setEl}
      className={cx('tabs_panel', className)}
      role="tabpanel"
      aria-labelledby={tabId}
      tabIndex={0}
      hidden={!active}
    >
      {(active || tabs?.keepMounted) && children}
    </div>
  )
}
