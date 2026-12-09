// The demo's notifications, shared by the header dropdown and the Overview's
// activity panel: reading them in one place updates the other.
import { computed, reactive, type Component } from 'vue'
import { CircleAlert, FileText, TrendingUp, Undo2, UserPlus } from '@lucide/vue'

export type DemoNotification = {
  id: number
  title: string
  message: string
  time: string
  icon: Component
  isNew: boolean
  important?: boolean
  danger?: boolean
  to?: string
}

export const notificationGroups = reactive<{ label: string; items: DemoNotification[] }[]>([
  {
    label: 'Today',
    items: [
      {
        id: 1,
        title: 'Payment failed',
        message: 'Order #2081 — the card was declined.',
        time: '12 min ago',
        icon: CircleAlert,
        isNew: true,
        important: true,
        danger: true,
        to: '/customers',
      },
      {
        id: 2,
        title: 'New customer',
        message: 'Radia Perlman started a Team trial.',
        time: '1 h ago',
        icon: UserPlus,
        isNew: true,
        to: '/customers',
      },
      {
        id: 3,
        title: 'Report ready',
        message: 'November revenue report was generated.',
        time: '3 h ago',
        icon: FileText,
        isNew: true,
      },
    ],
  },
  {
    label: 'Yesterday',
    items: [
      {
        id: 4,
        title: 'Plan upgraded',
        message: 'Globex moved to Enterprise (120 seats).',
        time: 'Yesterday',
        icon: TrendingUp,
        isNew: false,
      },
      {
        id: 5,
        title: 'Refund issued',
        message: 'Order #2075 was refunded.',
        time: 'Yesterday',
        icon: Undo2,
        isNew: false,
      },
    ],
  },
])

export const unread = computed(() => notificationGroups.flatMap((g) => g.items).filter((n) => n.isNew).length)

export function markAllRead() {
  for (const group of notificationGroups) for (const n of group.items) n.isNew = false
}
