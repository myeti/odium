import { Avatar, Badge } from '@odium-ui/react'

export default function Floating() {
  return (
    <div className="stack row large">
      <Avatar name="Ada Lovelace (2 new messages)" size="large">
        <Badge danger plain floating count={2} />
      </Avatar>
      <Avatar name="Acme Corp (new)" square size="large">
        <Badge main plain floating label="New" />
      </Avatar>
    </div>
  )
}
