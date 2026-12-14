import { useState } from 'react'
import { SearchX } from 'lucide-react'
import { Button, EmptyState, Field, StringInput, Table } from '@odium-ui/react'

const customers = [
  { id: 1, name: 'Ada Lovelace', city: 'London' },
  { id: 2, name: 'Alan Turing', city: 'Manchester' },
  { id: 3, name: 'Grace Hopper', city: 'New York' },
]

export default function Empty() {
  const [query, setQuery] = useState('Zuse')

  const rows = customers.filter((c) => c.name.toLowerCase().includes(query.trim().toLowerCase()))

  return (
    <>
      <Field label="Search customers">
        <StringInput value={query} onChange={setQuery} type="search" />
      </Field>
      <Table
        columns={[
          { key: 'name', label: 'Name' },
          { key: 'city', label: 'City' },
        ]}
        rows={rows}
        caption="Customers"
        hideCaption
        empty={
          <EmptyState
            small
            icon={<SearchX />}
            title="No customers match"
            description={`Nothing found for “${query}”.`}
            actions={
              <Button small soft onClick={() => setQuery('')}>
                Clear the search
              </Button>
            }
          />
        }
      />
    </>
  )
}
