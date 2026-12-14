import { DescriptionItem, DescriptionList, PieChart } from '@odium-ui/react'

const devices = [
  { label: 'Desktop', value: 5820 },
  { label: 'Mobile', value: 3910 },
  { label: 'Tablet', value: 640 },
]

export default function Accessibility() {
  return (
    <>
      <PieChart
        items={devices}
        title="Sessions by device"
        description="Desktop brings more than half of the sessions, mobile more than a third."
      />
      <DescriptionList inline>
        <DescriptionItem label="→ ↓">Next slice</DescriptionItem>
        <DescriptionItem label="← ↑">Previous slice (← and → follow the reading direction)</DescriptionItem>
        <DescriptionItem label="Home End">First / last slice</DescriptionItem>
        <DescriptionItem label="Escape">Hides the tooltip</DescriptionItem>
      </DescriptionList>
    </>
  )
}
