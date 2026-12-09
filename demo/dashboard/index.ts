// The simulated dashboard: pages built with Odium, as an app would.
import type { Component } from 'vue'
import { LayoutDashboard, UserRound, Users } from '@lucide/vue'
import Customers from './Customers.vue'
import Overview from './Overview.vue'
import Profile from './Profile.vue'

export type DashboardPage = {
  name: string
  title: string
  description: string
  icon: Component
  component: Component
  // Headings listed in the page's QuickMenu, if any.
  quickMenu?: string
  // The Page layout (default: a scrolling page).
  layout?: 'paper' | 'screen'
}

export const dashboard: DashboardPage[] = [
  {
    name: 'overview',
    title: 'Overview',
    description: 'Revenue, traffic and orders at a glance.',
    icon: LayoutDashboard,
    component: Overview,
    quickMenu: 'h2, h3',
  },
  {
    name: 'customers',
    title: 'Customers',
    description: 'Search, sort and manage your customers.',
    icon: Users,
    component: Customers,
    // A data screen: the table scrolls inside, the filters and the pagination stay.
    layout: 'screen',
  },
  {
    name: 'profile',
    title: 'Profile',
    description: 'Your details, notifications and security.',
    icon: UserRound,
    component: Profile,
  },
]
