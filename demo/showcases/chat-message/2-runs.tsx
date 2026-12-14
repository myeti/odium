import { ChatMessage } from '@odium-ui/react'

export default function Runs() {
  return (
    <div className="stack small">
      <ChatMessage author="Alan Turing" time="16:20">
        I’ve reviewed the report.
      </ChatMessage>
      <ChatMessage author="Alan Turing" continued>
        Two charts need a legend.
      </ChatMessage>
      <ChatMessage author="Alan Turing" continued>
        Otherwise, ship it.
      </ChatMessage>
      <ChatMessage own time="16:22">
        Thanks, fixing the legends now.
      </ChatMessage>
    </div>
  )
}
