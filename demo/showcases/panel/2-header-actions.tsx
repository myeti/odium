import { EllipsisVertical } from 'lucide-react'
import { Button, Panel, ProgressBar, ToggleInput } from '@odium-ui/react'

export default function HeaderActions() {
  return (
    <Panel
      title="Revenue"
      subtitle="All regions"
      header={
        <>
          <ToggleInput
            defaultValue="week"
            aria-label="Period"
            options={[
              { label: 'Day', value: 'day' },
              { label: 'Week', value: 'week' },
              { label: 'Month', value: 'month' },
            ]}
          />
          <Button soft aria-label="More" iconLeft={<EllipsisVertical />} />
        </>
      }
    >
      <ProgressBar value={64} label="Goal for the period" showValue />
    </Panel>
  )
}
