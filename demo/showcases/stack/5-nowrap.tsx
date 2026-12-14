import { Avatar } from '@odium-ui/react'

export default function Nowrap() {
  return (
    <div className="stack row small nowrap">
      <Avatar name="Grace Hopper" decorative />
      <div>
        <p className="text strong">Grace Hopper</p>
        <p className="text muted xsmall">Rear admiral, computer scientist</p>
      </div>
    </div>
  )
}
