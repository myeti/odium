import { Button, alert } from '@odium-ui/react'

export default function Tones() {
  return (
    <div className="stack row">
      <Button
        main
        soft
        onClick={() =>
          alert({ tone: 'main', title: 'New version available', message: 'Reload to get the latest features.' })
        }
      >
        Info
      </Button>
      <Button
        success
        soft
        onClick={() => alert({ tone: 'success', title: 'Export ready', message: 'The report was sent to your inbox.' })}
      >
        Success
      </Button>
      <Button
        warn
        soft
        onClick={() =>
          alert({ tone: 'warn', title: 'Storage almost full', message: 'You have used 92% of your storage.' })
        }
      >
        Warn
      </Button>
      <Button
        danger
        soft
        onClick={() =>
          alert({ tone: 'danger', title: 'Sync failed', message: 'The data source could not be reached.' })
        }
      >
        Danger
      </Button>
    </div>
  )
}
