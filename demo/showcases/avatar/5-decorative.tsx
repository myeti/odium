import { Avatar } from '@odium-ui/react'

export default function Decorative() {
  return (
    <div className="stack row small nowrap">
      <Avatar name="Ada Lovelace" decorative />
      <div>
        <p className="text strong">Ada Lovelace</p>
        <p className="text muted xsmall">ada@example.com</p>
      </div>
    </div>
  )
}
