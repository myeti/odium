import { useState } from 'react'
import { Archive, Search, Trash2 } from 'lucide-react'
import { Button, StringInput, Toolbar } from '@odium-ui/react'

export default function Accessibility() {
  const [query, setQuery] = useState('')

  return (
    <>
      <Toolbar label="Filters">
        <StringInput
          value={query}
          onChange={setQuery}
          type="search"
          icon={<Search />}
          placeholder="Search orders"
          aria-label="Search orders"
        />
      </Toolbar>
      <Toolbar
        label="Selection"
        small
        end={
          <>
            <Button soft iconLeft={<Archive />}>
              Archive
            </Button>
            <Button danger soft iconLeft={<Trash2 />}>
              Delete
            </Button>
          </>
        }
      >
        <span className="text muted small">3 orders selected</span>
      </Toolbar>
    </>
  )
}
