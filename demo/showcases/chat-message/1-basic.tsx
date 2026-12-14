import { ChatMessage } from '@odium-ui/react'

export default function Basic() {
  return (
    <div className="stack small">
      <ChatMessage author="Grace Hopper" time="09:12" datetime="2026-12-14T09:12">
        Did the deploy go through?
      </ChatMessage>
      <ChatMessage own time="09:13">
        Yes, 3 minutes ago. All checks are green.
      </ChatMessage>
    </div>
  )
}
