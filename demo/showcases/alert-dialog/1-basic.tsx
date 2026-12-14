import { useState } from 'react'
import { Button, alert } from '@odium-ui/react'

export default function Basic() {
  const [acknowledged, setAcknowledged] = useState(0)

  const show = async () => {
    await alert({ title: 'New version available', message: 'Reload the page to get the latest features.' })
    setAcknowledged((n) => n + 1)
  }

  // A string is the title.
  const short = async () => {
    await alert('Export ready')
    setAcknowledged((n) => n + 1)
  }

  return (
    <>
      <div className="stack row">
        <Button soft onClick={show}>
          With a message
        </Button>
        <Button soft onClick={short}>
          Title only
        </Button>
      </div>
      <p className="text muted">Acknowledged: {acknowledged}</p>
    </>
  )
}
