import { Announcement, ProgressBar } from '@odium-ui/react'

export default function Column() {
  return (
    <div className="stack">
      <p className="text">Storage used by the workspace.</p>
      <ProgressBar value={72} label="Storage" showValue />
      <Announcement warn title="Almost full">
        Archive old reports to free some room.
      </Announcement>
    </div>
  )
}
