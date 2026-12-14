import { Paperclip, Smile } from 'lucide-react'
import { Button, ChatComposer } from '@odium-ui/react'

export default function Tools() {
  return (
    <div className="stack">
      <ChatComposer
        tools={
          <>
            <Button small soft aria-label="Attach a file" iconLeft={<Paperclip />} />
            <Button small soft aria-label="Add an emoji" iconLeft={<Smile />} />
          </>
        }
      />
      <ChatComposer disabled placeholder="This conversation is closed" />
      <ChatComposer placeholder="Écrire un message…" label="Message" sendLabel="Envoyer" />
    </div>
  )
}
