import { useState } from 'react'
import { Download, Pencil, Search, Users } from 'lucide-react'
import { Button, CommandPalette, type CommandItem } from '@odium-ui/react'

const items: CommandItem[] = [
  {
    id: 'customers',
    label: 'Customers',
    group: 'Pages',
    icon: <Users />,
    to: '/customers',
    keywords: ['clients', 'accounts'],
  },
  {
    id: 'export',
    label: 'Export report',
    group: 'Actions',
    description: 'CSV, last 30 days',
    icon: <Download />,
    keywords: ['download'],
  },
  { id: 'edit', label: 'Éditer le profil', group: 'Actions', description: 'In French', icon: <Pencil /> },
]

export default function SearchExample() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <div className="stack row">
        <Button iconLeft={<Search />} onClick={() => setOpen(true)}>
          Search commands
        </Button>
      </div>
      <CommandPalette open={open} onOpenChange={setOpen} items={items} hotkey={false} />
    </>
  )
}
