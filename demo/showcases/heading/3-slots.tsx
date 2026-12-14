import { useState } from 'react'
import { ArrowLeft, Download } from 'lucide-react'
import { Button, Heading, ToggleInput } from '@odium-ui/react'

export default function Slots() {
  const [view, setView] = useState<string | null>('chart')

  return (
    <Heading
      title="Revenue"
      subtitle="By region"
      left={<Button small soft round aria-label="Back" iconLeft={<ArrowLeft />} />}
      center={
        <ToggleInput
          value={view}
          onChange={setView}
          aria-label="View"
          options={[
            { label: 'Chart', value: 'chart' },
            { label: 'Table', value: 'table' },
          ]}
        />
      }
      right={
        <Button small main plain iconLeft={<Download />}>
          Export
        </Button>
      }
    />
  )
}
