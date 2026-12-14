import { useState } from 'react'
import { Archive, Copy, Pencil, Share2, Trash2 } from 'lucide-react'
import { Dropdown, DropdownItem, DropdownSeparator } from '@odium-ui/react'

export default function Basic() {
  const [, setLast] = useState('none')

  return (
    <div className="stack row">
      <Dropdown label="Actions">
        <DropdownItem icon={<Pencil />} hint="E" onSelect={() => setLast('Edit')}>
          Edit
        </DropdownItem>
        <DropdownItem icon={<Copy />} hint="⌘D" onSelect={() => setLast('Duplicate')}>
          Duplicate
        </DropdownItem>
        <DropdownItem icon={<Share2 />} to="/styleguide/navigation">
          Share link
        </DropdownItem>
        <DropdownItem icon={<Archive />} disabled>
          Archive
        </DropdownItem>
        <DropdownSeparator />
        <DropdownItem icon={<Trash2 />} danger onSelect={() => setLast('Delete')}>
          Delete
        </DropdownItem>
      </Dropdown>
    </div>
  )
}
