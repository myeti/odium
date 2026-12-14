import { Badge, Loader } from '@odium-ui/react'

export default function Sizes() {
  return (
    <div className="stack row">
      <Loader size="small" />
      <Loader />
      <Loader size="large" />
      <Badge success>
        <Loader size="small" /> Syncing
      </Badge>
    </div>
  )
}
