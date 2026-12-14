import { useState } from 'react'
import { Search } from 'lucide-react'
import { Combobox, SelectInput, StringInput, Toolbar } from '@odium-ui/react'

const owners = ['Ada Lovelace', 'Alan Turing', 'Grace Hopper', 'Edsger Dijkstra', 'Barbara Liskov']
const sorts = [
  { label: 'Newest first', value: 'newest' },
  { label: 'Oldest first', value: 'oldest' },
  { label: 'Most commented', value: 'comments' },
]

export default function Selects() {
  const [query, setQuery] = useState('')
  const [owner, setOwner] = useState<string | null>(null)
  const [sort, setSort] = useState<string | null>('newest')

  return (
    <Toolbar
      label="Issues"
      small
      end={<SelectInput value={sort} onChange={setSort} options={sorts} aria-label="Sort" />}
    >
      <StringInput
        value={query}
        onChange={setQuery}
        type="search"
        icon={<Search />}
        placeholder="Search issues"
        aria-label="Search issues"
      />
      <Combobox value={owner} onChange={setOwner} options={owners} placeholder="Owner" aria-label="Owner" clearable />
    </Toolbar>
  )
}
