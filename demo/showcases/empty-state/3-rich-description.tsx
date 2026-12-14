import { KeyRound } from 'lucide-react'
import { Button, EmptyState } from '@odium-ui/react'

export default function RichDescription() {
  return (
    <EmptyState
      icon={<KeyRound />}
      title="No API keys"
      actions={
        <Button main plain>
          Create a key
        </Button>
      }
    >
      Create a key to call the API, then send it in the <code>Authorization</code> header of each request.
    </EmptyState>
  )
}
