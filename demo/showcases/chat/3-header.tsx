import { EllipsisVertical, Phone } from 'lucide-react'
import { Avatar, Button, Chat, ChatComposer, ChatMessage } from '@odium-ui/react'

export default function Header() {
  return (
    <Chat
      title="Ada Lovelace"
      subtitle="Active now"
      height="20rem"
      left={<Avatar name="Ada Lovelace" status="online" />}
      actions={
        <>
          <Button small soft aria-label="Call" iconLeft={<Phone />} />
          <Button small soft aria-label="More" iconLeft={<EllipsisVertical />} />
        </>
      }
      composer={<ChatComposer />}
    >
      <ChatMessage author="Ada Lovelace" time="14:02">
        The analytical engine draft is ready.
      </ChatMessage>
      <ChatMessage own time="14:03" status="Read">
        Great, send it over!
      </ChatMessage>
    </Chat>
  )
}
