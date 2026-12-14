import { Badge } from '@odium-ui/react'

export default function Statuses() {
  return (
    <div className="stack row">
      <Badge label="Draft" />
      <Badge main label="Trial" />
      <Badge success dot label="Paid" />
      <Badge warn dot label="Pending" />
      <Badge danger dot label="Failed" />
      <Badge invert label="Archived" />
    </div>
  )
}
