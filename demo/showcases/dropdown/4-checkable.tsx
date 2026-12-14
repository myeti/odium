import { useState } from 'react'
import { Dropdown, DropdownItem, DropdownLabel, DropdownSeparator } from '@odium-ui/react'

export default function Checkable() {
  const [columns, setColumns] = useState<Record<string, boolean>>({ Name: true, Email: true, Role: false })
  const [density, setDensity] = useState('Comfortable')

  return (
    <div className="stack row">
      <Dropdown label="View options">
        <DropdownLabel>Columns</DropdownLabel>
        {Object.entries(columns).map(([column, shown]) => (
          <DropdownItem
            key={column}
            type="checkbox"
            checked={shown}
            onSelect={() => setColumns({ ...columns, [column]: !shown })}
          >
            {column}
          </DropdownItem>
        ))}
        <DropdownSeparator />
        <DropdownLabel>Density</DropdownLabel>
        {['Compact', 'Comfortable'].map((option) => (
          <DropdownItem key={option} type="radio" checked={density === option} onSelect={() => setDensity(option)}>
            {option}
          </DropdownItem>
        ))}
      </Dropdown>
    </div>
  )
}
