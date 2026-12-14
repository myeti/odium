import { DescriptionItem, DescriptionList } from '@odium-ui/react'

export default function Columns() {
  return (
    <DescriptionList columns={3}>
      <DescriptionItem label="Customer" value="Acme Corp" />
      <DescriptionItem label="Plan" value="Enterprise" />
      <DescriptionItem label="MRR" value="€4,320" />
      <DescriptionItem label="Seats" value={240} />
      <DescriptionItem label="Renewal" value="March 1, 2027" />
      <DescriptionItem label="Region" value="eu-west-3 (Paris)" />
    </DescriptionList>
  )
}
