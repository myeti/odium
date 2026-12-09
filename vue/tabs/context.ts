import type { Component, InjectionKey, Ref } from 'vue'

// What a <Tab> registers with its <Tabs>: the tab button is rendered by Tabs,
// the panel by the Tab itself.
export type TabEntry = {
  name: string
  title: string
  icon?: string | Component
  tag?: string
  disabled?: boolean
  tabId: string
  panelId: string
  // The panel, always in the DOM: gives the tabs their document order.
  el: HTMLElement | undefined
}

export type TabsContext = {
  active: Readonly<Ref<string | undefined>>
  keepMounted: Readonly<Ref<boolean>>
  register: (entry: TabEntry) => () => void
}

export const tabsKey: InjectionKey<TabsContext> = Symbol('OdTabs')
