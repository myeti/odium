import { useState } from 'react'
import { Download, Plus, Search } from 'lucide-react'
import { Button, StringInput, ToggleInput, Toolbar } from '@odium-ui/react'

const statuses = [
  { label: 'All', value: 'all' },
  { label: 'Open', value: 'open' },
  { label: 'Closed', value: 'closed' },
]

export default function Basic() {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState<string | null>('all')

  return (
    <Toolbar
      label="Issues"
      end={
        <>
          <Button soft iconLeft={<Download />}>
            Export
          </Button>
          <Button main plain iconLeft={<Plus />}>
            New issue
          </Button>
        </>
      }
    >
      <StringInput
        value={query}
        onChange={setQuery}
        type="search"
        icon={<Search />}
        placeholder="Search issues"
        aria-label="Search issues"
      />
      <ToggleInput value={status} onChange={setStatus} aria-label="Status" options={statuses} />
    </Toolbar>
  )
}
