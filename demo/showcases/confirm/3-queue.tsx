import { useState } from 'react'
import { Button, confirm } from '@odium-ui/react'

export default function Queue() {
  const [result, setResult] = useState('—')

  const ask = async () => {
    const [publish, notify] = await Promise.all([confirm('Publish the dashboard?'), confirm('Notify the team too?')])
    setResult(`publish: ${publish}, notify: ${notify}`)
  }

  return (
    <>
      <div className="stack row">
        <Button soft onClick={ask}>
          Ask two questions
        </Button>
      </div>
      <p className="text muted">Answers: {result}</p>
    </>
  )
}
