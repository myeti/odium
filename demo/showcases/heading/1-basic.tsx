import { Plus } from 'lucide-react'
import { Button, Heading } from '@odium-ui/react'

export default function Basic() {
  return (
    <>
      <Heading
        title="Dashboards"
        subtitle="Shared with your team"
        right={
          <Button small soft iconLeft={<Plus />}>
            New dashboard
          </Button>
        }
      />
      <p className="text muted">The content of the part comes right after its heading.</p>
    </>
  )
}
