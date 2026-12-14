import { useState } from 'react'
import { Bell, CheckCheck, Download, ServerCrash } from 'lucide-react'
import { Button, NotificationItem, NotificationList, Popover } from '@odium-ui/react'

export default function HeaderActions() {
  const [unread, setUnread] = useState(true)

  return (
    <div className="stack row">
      <Popover
        title="Notifications"
        trigger={(props, open) => (
          <Button {...props} aria-expanded={open} soft aria-label="Notifications" iconLeft={<Bell />} />
        )}
        actions={
          <Button small soft iconLeft={<CheckCheck />} disabled={!unread} onClick={() => setUnread(false)}>
            Mark all read
          </Button>
        }
      >
        <NotificationList label="Notifications">
          <NotificationItem
            title="API errors above threshold"
            message="5xx responses reached 4.2% on eu-west-1."
            time="2 min"
            icon={<ServerCrash />}
            new={unread}
          />
          <NotificationItem title="Export ready" message="Revenue — Q4 2026.csv" time="3 h" icon={<Download />} />
        </NotificationList>
      </Popover>
    </div>
  )
}
