import { useState } from 'react'
import { Tag } from '@odium-ui/react'

export default function Removable() {
  const [filters, setFilters] = useState(['Design', 'Vue', 'Accessibility', 'RTL'])

  const remove = (filter: string) => setFilters(filters.filter((f) => f !== filter))

  return (
    <div className="stack row">
      {filters.map((filter) => (
        <Tag key={filter} soft removable label={filter} onRemove={() => remove(filter)} />
      ))}
    </div>
  )
}
