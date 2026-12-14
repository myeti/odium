// The simulated dashboard: pages built with Odium UI, as an app would.
import type { Component } from 'vue'
import { LayoutDashboard, Mail, MessagesSquare, UserRound, Users } from '@lucide/vue'
import Chatbot from './Chatbot.vue'
import Emails from './Emails.vue'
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
    name: 'chatbot',
    title: 'Team chat',
    description: 'Channels and direct messages — and an assistant that answers from your data.',
    icon: MessagesSquare,
    component: Chatbot,
    // A conversation: the log scrolls inside, the composer stays.
    layout: 'screen',
  },
  {
    name: 'emails',
    title: 'Emails',
    description: 'Read, sort and answer your mail.',
    icon: Mail,
    component: Emails,
    // A webmail: three panes side by side, each scrolling on its own.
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
