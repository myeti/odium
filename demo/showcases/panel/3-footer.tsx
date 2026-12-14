import { Download, RefreshCw } from 'lucide-react'
import { Button, Panel } from '@odium-ui/react'

export default function Footer() {
  return (
    <Panel
      title="Monthly report"
      subtitle="Generated this morning"
      footer={
        <>
          <Button small soft iconLeft={<RefreshCw />}>
            Refresh
          </Button>
          <Button small main plain iconLeft={<Download />}>
            Export
          </Button>
        </>
      }
    >
      <p className="text muted">Revenue, churn and new customers for the past month.</p>
    </Panel>
  )
}
