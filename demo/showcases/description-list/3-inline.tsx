import { DescriptionItem, DescriptionList } from '@odium-ui/react'

export default function Inline() {
  return (
    <DescriptionList inline divided>
      <DescriptionItem label="Invoice" value="#2088" />
      <DescriptionItem label="Issued" value="December 9, 2026" />
      <DescriptionItem label="Amount" value="€1,250.00" />
      <DescriptionItem label="Reference" value="INV-2026-12-2088" />
    </DescriptionList>
  )
}
