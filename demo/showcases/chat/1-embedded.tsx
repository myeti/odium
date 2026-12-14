import { useState } from 'react'
import { Chat, ChatComposer, ChatMessage } from '@odium-ui/react'

type Message = { id: number; author: string; own?: boolean; text: string; time: string }

export default function Embedded() {
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, author: 'Assistant', text: 'Hello! Ask me anything about your dashboard.', time: '10:40' },
    { id: 2, author: 'You', own: true, text: 'How did revenue do this month?', time: '10:41' },
    {
      id: 3,
      author: 'Assistant',
      text: 'Revenue is €184,210, up 12.4% on last month — Online grew the most.',
      time: '10:41',
    },
  ])
  const [typing] = useState(false)

  function send(text: string) {
    setMessages((list) => [...list, { id: Date.now(), author: 'You', own: true, text, time: 'Now' }])
  }

  return (
    <Chat title="Assistant" subtitle="Online" height="28rem" composer={<ChatComposer onSend={send} />}>
      <p className="divider">Today</p>
      {messages.map((message) => (
        <ChatMessage key={message.id} author={message.author} own={message.own} time={message.time}>
          {message.text}
        </ChatMessage>
      ))}
      {typing && <ChatMessage author="Assistant" typing />}
    </Chat>
  )
}
