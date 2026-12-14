import { Avatar, Badge, DescriptionItem, DescriptionList } from '@odium-ui/react'

export default function RichContent() {
  return (
    <DescriptionList inline>
      <DescriptionItem label="Status">
        <Badge success dot label="Paid" />
      </DescriptionItem>
      <DescriptionItem label="Owner">
        <span className="stack row small">
          <Avatar name="Ada Lovelace" size="small" decorative /> Ada Lovelace
        </span>
      </DescriptionItem>
      <DescriptionItem label="Last deploy">
        <code>a1f9c2e</code>, 2 hours ago
      </DescriptionItem>
      <DescriptionItem label={<code>--od-space-m</code>}>1rem</DescriptionItem>
    </DescriptionList>
  )
}
