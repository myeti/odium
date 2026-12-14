import { Archive } from 'lucide-react'
import { Button, toast } from '@odium-ui/react'

const archive = () =>
  toast({
    message: 'Report moved to the archive.',
    action: { label: 'Undo', onClick: () => toast.info('Report restored.') },
  })

export default function Action() {
  return (
    <div className="stack row">
      <Button soft iconLeft={<Archive />} onClick={archive}>
        Archive report
      </Button>
    </div>
  )
}
