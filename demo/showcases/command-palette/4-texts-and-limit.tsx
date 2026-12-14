import { useState } from 'react'
import { FileText, Search } from 'lucide-react'
import { Button, CommandPalette, type CommandItem } from '@odium-ui/react'

const items: CommandItem[] = Array.from({ length: 40 }, (_, i) => ({
  id: `report-${i + 1}`,
  label: `Rapport ${i + 1}`,
  group: 'Rapports',
  icon: <FileText />,
}))

export default function TextsAndLimit() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <div className="stack row">
        <Button iconLeft={<Search />} onClick={() => setOpen(true)}>
          Rechercher un rapport
        </Button>
      </div>
      <CommandPalette
        open={open}
        onOpenChange={setOpen}
        items={items}
        hotkey={false}
        limit={5}
        label="Rapports"
        placeholder="Rechercher un rapport…"
        emptyLabel="Aucun résultat"
        navigateLabel="pour naviguer"
        selectLabel="pour ouvrir"
        closeLabel="pour fermer"
      />
    </>
  )
}
