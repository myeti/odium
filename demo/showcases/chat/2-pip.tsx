import { useState } from 'react'
import { MessageCircle, Minus } from 'lucide-react'
import { Button, Chat, ChatComposer, ChatMessage } from '@odium-ui/react'

export default function Pip() {
  const [open, setOpen] = useState(false)

  if (!open) {
    return (
      <Button
        className="chat-launcher"
        main
        plain
        round
        aria-label="Open the chat"
        iconLeft={<MessageCircle />}
        onClick={() => setOpen(true)}
      />
    )
  }

  return (
    <Chat
      pip
      title="Support"
      subtitle="We reply in a few minutes"
      actions={<Button small soft aria-label="Minimize" iconLeft={<Minus />} onClick={() => setOpen(false)} />}
      composer={<ChatComposer />}
    >
      <ChatMessage author="Grace" time="09:12">
        Hi! How can we help you today?
      </ChatMessage>
    </Chat>
  )
}
