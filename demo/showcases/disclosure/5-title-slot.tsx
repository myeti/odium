import { Badge, Disclosure } from '@odium-ui/react'

export default function TitleSlot() {
  return (
    <Disclosure
      title={
        <span className="stack row small">
          Pending invitations <Badge main label="3" />
        </span>
      }
      subtitle="Sent this week"
    >
      <p>Ada, Grace and Margaret haven't joined yet.</p>
    </Disclosure>
  )
}
