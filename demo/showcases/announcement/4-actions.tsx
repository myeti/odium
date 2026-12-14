import { useState } from 'react'
import { Announcement, Button } from '@odium-ui/react'

export default function Actions() {
  const [visible, setVisible] = useState(true)

  return visible ? (
    <Announcement
      title="New version available"
      dismissible
      onDismiss={() => setVisible(false)}
      actions={
        <>
          <Button small soft onClick={() => setVisible(false)}>
            Later
          </Button>
          <Button small main plain>
            Update
          </Button>
        </>
      }
    >
      Odium UI 2.0 brings data tables and charts.
    </Announcement>
  ) : (
    <div className="stack row">
      <Button small soft onClick={() => setVisible(true)}>
        Show the announcement again
      </Button>
    </div>
  )
}
