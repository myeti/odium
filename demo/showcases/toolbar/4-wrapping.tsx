import { useState } from 'react'
import { Download, Plus, Search } from 'lucide-react'
import { Button, Grid, GridItem, StringInput, ToggleInput, Toolbar } from '@odium-ui/react'

const periods = [
  { label: 'Day', value: 'day' },
  { label: 'Week', value: 'week' },
  { label: 'Month', value: 'month' },
]

export default function Wrapping() {
  const [query, setQuery] = useState('')
  const [period, setPeriod] = useState<string | null>('week')

  // A third of the width, as in a side column.
  return (
    <Grid cols={3}>
      <GridItem>
        <Toolbar
          label="Orders"
          small
          end={
            <>
              <Button soft iconLeft={<Download />} aria-label="Export" />
              <Button main plain iconLeft={<Plus />}>
                New
              </Button>
            </>
          }
        >
          <StringInput
            value={query}
            onChange={setQuery}
            type="search"
            icon={<Search />}
            placeholder="Search"
            aria-label="Search orders"
          />
          <ToggleInput value={period} onChange={setPeriod} aria-label="Period" options={periods} />
        </Toolbar>
      </GridItem>
    </Grid>
  )
}
