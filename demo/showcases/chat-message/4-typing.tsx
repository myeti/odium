import { ChatMessage } from '@odium-ui/react'

export default function Typing() {
  return (
    <div className="stack small">
      <ChatMessage own time="11:30">
        Summarize last week’s incidents.
      </ChatMessage>
      <ChatMessage author="Assistant" typing />
    </div>
  )
}
