import { useRef } from 'react'
import { Button, toast } from '@odium-ui/react'

const upload = () => {
  const id = toast({ title: 'Uploading 3 files…', duration: 0 })
  setTimeout(() => toast.update(id, { title: '2 of 3 files uploaded', duration: 0 }), 1000)
  setTimeout(() => toast.update(id, { tone: 'success', title: 'Uploaded', message: '3 files are ready.' }), 2000)
}

export default function Update() {
  const last = useRef<number>(undefined)

  const show = () => (last.current = toast({ message: 'Closed by the next button.', duration: 0 }))
  const dismiss = () => last.current !== undefined && toast.dismiss(last.current)

  return (
    <div className="stack row">
      <Button soft onClick={upload}>
        Upload files
      </Button>
      <Button soft onClick={show}>
        Show a toast
      </Button>
      <Button soft onClick={dismiss}>
        Dismiss it
      </Button>
    </div>
  )
}
