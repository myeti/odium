import { Avatar } from '@odium-ui/react'

export default function Square() {
  return (
    <div className="stack row">
      <Avatar name="Acme Corp" square />
      <Avatar name="Globex" square size="large" />
      <Avatar name="Design Team" square size="xlarge" />
    </div>
  )
}
