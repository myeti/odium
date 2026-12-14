import { Avatar } from '@odium-ui/react'

export default function Status() {
  return (
    <div className="stack row">
      <Avatar name="Ada Lovelace" status="online" size="large" />
      <Avatar name="Alan Turing" status="busy" size="large" />
      <Avatar name="Grace Hopper" status="away" size="large" />
      <Avatar name="Edsger Dijkstra" status="offline" size="large" />
      <Avatar name="Barbara Liskov" status="busy" statusLabel="in a meeting" size="large" />
    </div>
  )
}
