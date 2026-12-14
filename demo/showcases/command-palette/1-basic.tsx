import { useState } from 'react'
import { LayoutDashboard, Search, UserPlus, UserRound, Users } from 'lucide-react'
import { Button, CommandPalette, toast, type CommandItem } from '@odium-ui/react'

const items: CommandItem[] = [
  { id: 'overview', label: 'Overview', group: 'Pages', icon: <LayoutDashboard />, to: '/overview' },
  { id: 'customers', label: 'Customers', group: 'Pages', icon: <Users />, to: '/customers' },
  { id: 'profile', label: 'Profile', group: 'Pages', icon: <UserRound />, to: '/profile' },
  {
    id: 'new-customer',
    label: 'New customer',
    group: 'Actions',
    icon: <UserPlus />,
    action: () => toast.success({ title: 'Customer created', message: 'Ada Lovelace was added.' }),
  },
]

export default function Basic() {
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
