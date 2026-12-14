import { ColumnChart, DescriptionItem, DescriptionList } from '@odium-ui/react'

const quarters = ['Q1', 'Q2', 'Q3', 'Q4']
const signups = [
  { name: '2025', values: [1820, 2140, 2390, 2610] },
  { name: '2026', values: [2310, 2780, 3050, 3420] },
]

export default function Accessibility() {
  return (
    <>
      <ColumnChart
        labels={quarters}
        series={signups}
        title="Sign-ups per quarter, 2025 vs 2026"
        description="2026 is ahead of 2025 in every quarter, by 31% in Q4."
      />
      <DescriptionList inline>
        <DescriptionItem label="← →">Previous / next label, following the reading direction</DescriptionItem>
        <DescriptionItem label="↑ ↓">Next / previous series at that label</DescriptionItem>
        <DescriptionItem label="Home End">First / last label</DescriptionItem>
        <DescriptionItem label="Escape">Hides the tooltip</DescriptionItem>
      </DescriptionList>
    </>
  )
}
