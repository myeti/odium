import { ChatMessage } from '@odium-ui/react'

export default function Status() {
  return (
    <div className="stack small">
      <ChatMessage own time="10:01" status="Read">
        The invoice is attached.
      </ChatMessage>
      <ChatMessage own time="10:02" status="Sending…">
        And the receipt.
      </ChatMessage>
      <ChatMessage own time="10:02" status="Not sent — check your connection" error>
        Can you confirm?
      </ChatMessage>
    </div>
  )
}
