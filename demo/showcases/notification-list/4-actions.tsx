import { useState } from 'react'
import { CreditCard, Download, Trash2, UserPlus } from 'lucide-react'
import { Button, NotificationItem, NotificationList } from '@odium-ui/react'

export default function Actions() {
  const [removed, setRemoved] = useState<string[]>([])
  const remove = (title: string) => setRemoved([...removed, title])

  return (
    <>
      <NotificationList title="Notifications">
        {!removed.includes('invite') && (
          <NotificationItem
            title="Léa Martin invited you to “Growth”"
            message="Join the workspace to see its dashboards."
            time="1 h"
            icon={<UserPlus />}
            new
            actions={
              <>
                <Button small soft onClick={() => remove('invite')}>
                  Decline
                </Button>
                <Button small main plain onClick={() => remove('invite')}>
                  Join
                </Button>
              </>
            }
          />
        )}
        {!removed.includes('export') && (
          <NotificationItem
            title="Export ready"
            message="Revenue — Q4 2026.csv is ready to download."
            time="3 h"
            icon={<Download />}
            to="#actions"
            actions={
              <Button
                small
                soft
                aria-label="Delete “Export ready”"
                iconLeft={<Trash2 />}
                onClick={() => remove('export')}
              />
            }
          />
        )}
        {!removed.includes('payment') && (
          <NotificationItem
            title="Payment received"
            message="Invoice #2026-114 was paid by Acme Corp."
            time="Dec 2"
            icon={<CreditCard />}
            actions={
              <Button
                small
                soft
                aria-label="Delete “Payment received”"
                iconLeft={<Trash2 />}
                onClick={() => remove('payment')}
              />
            }
          />
        )}
      </NotificationList>
      {removed.length > 0 && (
        <div className="stack row">
          <Button small soft onClick={() => setRemoved([])}>
            Restore
          </Button>
        </div>
      )}
    </>
  )
}
