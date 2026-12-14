import { Copy, Settings } from 'lucide-react'
import { Button, Tooltip } from '@odium-ui/react'

export default function Basic() {
  return (
    <div className="stack row">
      <Tooltip text="Copy to clipboard">
        <Button soft aria-label="Copy" iconLeft={<Copy />} />
      </Tooltip>
      <Tooltip text="Workspace settings">
        <Button soft aria-label="Settings" iconLeft={<Settings />} />
      </Tooltip>
      <Tooltip text="Starts the export in the background">
        <Button main plain>
          Export
        </Button>
      </Tooltip>
    </div>
  )
}
