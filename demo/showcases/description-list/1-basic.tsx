import { DescriptionItem, DescriptionList } from '@odium-ui/react'

export default function Basic() {
  return (
    <DescriptionList>
      <DescriptionItem label="Customer" value="Acme Corp" />
      <DescriptionItem label="Seats" value={240} />
      <DescriptionItem label="Renewal" value="March 1, 2027" />
    </DescriptionList>
  )
}
