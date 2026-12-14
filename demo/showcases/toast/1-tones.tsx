import { Button, toast } from '@odium-ui/react'

export default function Tones() {
  return (
    <div className="stack row">
      <Button soft onClick={() => toast('Settings saved.')}>
        Neutral
      </Button>
      <Button main soft onClick={() => toast.info({ title: 'New version', message: 'Reload to update.' })}>
        Info
      </Button>
      <Button success soft onClick={() => toast.success({ title: 'Saved', message: 'Your changes are live.' })}>
        Success
      </Button>
      <Button warn soft onClick={() => toast.warn('Storage almost full.')}>
        Warn
      </Button>
      <Button danger soft onClick={() => toast.danger({ title: 'Error', message: 'The report could not be deleted.' })}>
        Danger
      </Button>
    </div>
  )
}
