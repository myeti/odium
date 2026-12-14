import { DescriptionItem, DescriptionList, LineChart } from '@odium-ui/react'

const months = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const users = [
  { name: 'Active users', values: [8120, 8340, 8910, 9460, 10230, 11080] },
  { name: 'New users', values: [1210, 1180, 1420, 1590, 1730, 1960] },
]

export default function Accessibility() {
  return (
    <>
      <LineChart
        labels={months}
        series={users}
        title="Users per month, second half of 2026"
        description="Active users grew every month, from 8,120 in July to 11,080 in December."
        height="12rem"
      />
      <DescriptionList inline>
        <DescriptionItem label="← →">Previous / next label, following the reading direction</DescriptionItem>
        <DescriptionItem label="↑ ↓">Highlight the next / previous series</DescriptionItem>
        <DescriptionItem label="Home End">First / last label</DescriptionItem>
        <DescriptionItem label="Escape">Hides the tooltip</DescriptionItem>
      </DescriptionList>
    </>
  )
}
