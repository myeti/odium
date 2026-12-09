import { createContext, type ReactNode } from 'react'

// What a <Tab> registers with its <Tabs>: the tab button is rendered by Tabs,
// the panel by the Tab itself.
export type TabEntry = {
  name: string
  title: string
  icon?: ReactNode
  tag?: string
  disabled?: boolean
  tabId: string
  panelId: string
  // The panel, always in the DOM: gives the tabs their document order.
  el: HTMLElement | null
}

export type TabsContextValue = {
  active: string | undefined
  keepMounted: boolean
  register: (entry: TabEntry) => () => void
}

export const TabsContext = createContext<TabsContextValue | null>(null)
