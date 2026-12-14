import { useState, type ReactNode } from 'react'
import { CheckCheck, Download, Rocket, ServerCrash, TriangleAlert } from 'lucide-react'
import { Button, NotificationItem, NotificationList } from '@odium-ui/react'

type Notification = {
  id: number
  title: string
  message: string
  time: string
  icon: ReactNode
  new: boolean
  tone?: 'danger' | 'warn' | 'success'
}

const initial: Notification[] = [
  {
    id: 1,
    title: 'API errors above threshold',
    message: '5xx responses reached 4.2% on eu-west-1 over the last 10 minutes.',
    time: '2 min',
    icon: <ServerCrash />,
    new: true,
    tone: 'danger',
  },
  {
    id: 2,
    title: 'Storage almost full',
    message: '92% of the workspace storage is used.',
    time: '1 h',
    icon: <TriangleAlert />,
    new: true,
    tone: 'warn',
  },
  {
    id: 3,
    title: 'Deployment succeeded',
    message: 'v2.4.0 is live on production.',
    time: '2 h',
    icon: <Rocket />,
    new: false,
    tone: 'success',
  },
  { id: 4, title: 'Export ready', message: 'Revenue — Q4 2026.csv', time: '3 h', icon: <Download />, new: true },
]

export default function UnreadAndImportant() {
  const [notifications, setNotifications] = useState(initial)

  const unread = notifications.filter((n) => n.new).length
  const markAllRead = () => setNotifications(notifications.map((n) => ({ ...n, new: false })))

  return (
    <NotificationList
      title={unread ? `Notifications (${unread} new)` : 'Notifications'}
      label="Notifications"
      actions={
        <Button small soft iconLeft={<CheckCheck />} disabled={!unread} onClick={markAllRead}>
          Mark all read
        </Button>
      }
    >
      {notifications.map((n) => (
        <NotificationItem
          key={n.id}
          title={n.title}
          message={n.message}
          time={n.time}
          icon={n.icon}
          new={n.new}
          important={!!n.tone}
          danger={n.tone === 'danger'}
          warn={n.tone === 'warn'}
          success={n.tone === 'success'}
        />
      ))}
    </NotificationList>
  )
}
