import { Button, toast } from '@odium-ui/react'

export default function Duration() {
  return (
    <div className="stack row">
      <Button soft onClick={() => toast('Closes after 5 seconds.')}>
        Default
      </Button>
      <Button soft onClick={() => toast({ message: 'Closes after 2 seconds.', duration: 2000 })}>
        Short
      </Button>
      <Button soft onClick={() => toast({ title: 'Sticky', message: 'Stays until closed.', duration: 0 })}>
        Sticky
      </Button>
      <Button soft onClick={() => toast.dismiss()}>
        Dismiss all
      </Button>
    </div>
  )
}
