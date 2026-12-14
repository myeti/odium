import { useState } from 'react'
import { Trash2 } from 'lucide-react'
import { Button, confirm } from '@odium-ui/react'

export default function Danger() {
  const [result, setResult] = useState('—')

  const remove = async () => {
    const ok = await confirm({
      title: 'Delete this report?',
      message: 'Its charts and comments are deleted too. This cannot be undone.',
      confirmLabel: 'Delete',
      danger: true,
    })
    setResult(ok ? 'Deleted' : 'Not deleted')
  }

  return (
    <>
      <div className="stack row">
        <Button danger soft iconLeft={<Trash2 />} onClick={remove}>
          Delete
        </Button>
      </div>
      <p className="text muted">Last answer: {result}</p>
    </>
  )
}
