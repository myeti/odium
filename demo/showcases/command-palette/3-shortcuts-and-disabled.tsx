import { useState } from 'react'
import { Copy, Download, LogOut, Search } from 'lucide-react'
import { Button, CommandPalette, toast, type CommandItem } from '@odium-ui/react'

const items: CommandItem[] = [
  {
    id: 'copy-link',
    label: 'Copy link',
    icon: <Copy />,
    shortcut: ['⌘', '⇧', 'C'],
    action: () => toast('Link copied to the clipboard.'),
  },
  {
    id: 'export',
    label: 'Export report',
    icon: <Download />,
    shortcut: ['⌘', 'E'],
    action: () =>
      toast.promise(new Promise((resolve) => setTimeout(resolve, 1500)), {
        loading: 'Exporting the report…',
        success: 'Report exported.',
      }),
  },
  { id: 'sign-out', label: 'Sign out', description: 'Not in the demo', icon: <LogOut />, disabled: true },
]

export default function ShortcutsAndDisabled() {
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
