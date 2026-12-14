import { useState } from 'react'
import { ArrowLeft, Download } from 'lucide-react'
import { Button, PageHeader, ToggleInput } from '@odium-ui/react'

export default function LeftAndCenter() {
  const [period, setPeriod] = useState<string | null>('week')

  return (
    <PageHeader
      title="Analytics"
      subtitle="Last 30 days"
      left={<Button soft round aria-label="Back" iconLeft={<ArrowLeft />} />}
      center={
        <ToggleInput
          value={period}
          onChange={setPeriod}
          aria-label="Period"
          options={[
            { label: 'Day', value: 'day' },
            { label: 'Week', value: 'week' },
            { label: 'Month', value: 'month' },
          ]}
        />
      }
      right={
        <Button main plain iconLeft={<Download />}>
          Export
        </Button>
      }
    />
  )
}
