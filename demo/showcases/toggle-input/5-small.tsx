import { useState } from 'react'
import { Download } from 'lucide-react'
import { Button, ToggleInput, Toolbar } from '@odium-ui/react'

const statuses = [
  { label: 'All', value: 'all' },
  { label: 'Open', value: 'open' },
  { label: 'Closed', value: 'closed' },
]

export default function Small() {
  const [status, setStatus] = useState<string | null>('all')
  const [range, setRange] = useState<string | null>('7d')

  return (
    <>
      <div className="stack row">
        <ToggleInput value={status} onChange={setStatus} small options={statuses} aria-label="Status" />
        <Button small soft iconLeft={<Download />}>
          Export
        </Button>
      </div>
      <Toolbar
        label="Filters"
        small
        end={
          <Button main plain>
            Apply
          </Button>
        }
      >
        <ToggleInput value={range} onChange={setRange} options={['24h', '7d', '30d']} aria-label="Range" />
      </Toolbar>
    </>
  )
}
