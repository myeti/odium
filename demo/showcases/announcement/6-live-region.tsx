import { useState } from 'react'
import { Announcement, Button } from '@odium-ui/react'

export default function LiveRegion() {
  const [result, setResult] = useState<'saved' | 'failed' | null>(null)

  return (
    <>
      <div className="stack row">
        <Button soft onClick={() => setResult('saved')}>
          Save
        </Button>
        <Button danger soft onClick={() => setResult('failed')}>
          Save (fails)
        </Button>
      </div>
      {result === 'saved' ? (
        <Announcement success title="Saved">
          Your changes are live.
        </Announcement>
      ) : result === 'failed' ? (
        <Announcement danger urgent title="Couldn’t save">
          The server didn’t respond. Try again in a moment.
        </Announcement>
      ) : null}
    </>
  )
}
