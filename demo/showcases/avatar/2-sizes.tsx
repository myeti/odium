import { Avatar } from '@odium-ui/react'

export default function Sizes() {
  return (
    <div className="stack row">
      <Avatar name="Ada Lovelace" size="small" />
      <Avatar name="Ada Lovelace" />
      <Avatar name="Ada Lovelace" size="large" />
      <Avatar name="Ada Lovelace" size="xlarge" />
    </div>
  )
}
