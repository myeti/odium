import { useState } from 'react'
import { Archive } from 'lucide-react'
import { Button, confirm } from '@odium-ui/react'

export default function Basic() {
  const [result, setResult] = useState('—')

  const archive = async () => {
    const ok = await confirm({
      title: 'Archive this report?',
      message: 'You can restore it from the archive at any time.',
    })
    setResult(ok ? 'Archived' : 'Kept')
  }

  // A string is the title.
  const publish = async () => setResult((await confirm('Publish the dashboard?')) ? 'Published' : 'Not published')

  return (
    <>
      <div className="stack row">
        <Button soft iconLeft={<Archive />} onClick={archive}>
          Archive
        </Button>
        <Button soft onClick={publish}>
          Publish
        </Button>
      </div>
      <p className="text muted">Last answer: {result}</p>
    </>
  )
}
