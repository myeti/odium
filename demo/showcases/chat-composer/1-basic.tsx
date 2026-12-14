import { useState } from 'react'
import { ChatComposer } from '@odium-ui/react'

export default function Basic() {
  const [, setLast] = useState('')

  return <ChatComposer placeholder="Ask the assistant…" onSend={setLast} />
}
