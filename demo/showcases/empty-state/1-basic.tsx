import { FolderOpen, Plus, Upload } from 'lucide-react'
import { Button, EmptyState } from '@odium-ui/react'

export default function Basic() {
  return (
    <EmptyState
      icon={<FolderOpen />}
      title="No reports yet"
      description="Reports you create or that are shared with you appear here."
      actions={
        <>
          <Button soft iconLeft={<Upload />}>
            Import
          </Button>
          <Button main plain iconLeft={<Plus />}>
            New report
          </Button>
        </>
      }
    />
  )
}
