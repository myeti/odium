import { useState } from 'react'
import { ColumnChart, ToggleInput } from '@odium-ui/react'

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const revenue = [
  { name: 'Online', values: [48200, 51400, 56900, 54100, 61800, 66300, 63900, 59200, 68400, 72100, 79800, 91200] },
  { name: 'Retail', values: [31800, 29400, 33100, 35600, 34200, 36900, 38400, 37100, 35800, 39200, 42600, 51900] },
  { name: 'Partners', values: [12100, 13800, 12900, 15400, 17200, 16800, 18900, 17600, 19800, 21400, 22900, 24100] },
]

export default function Stacked() {
  const [layout, setLayout] = useState<string | null>('stacked')

  return (
    <>
      <div className="stack row">
        <ToggleInput
          value={layout}
          onChange={setLayout}
          aria-label="Layout"
          options={[
            { label: 'Grouped', value: 'grouped' },
            { label: 'Stacked', value: 'stacked' },
          ]}
        />
      </div>
      <ColumnChart labels={months} series={revenue} stacked={layout === 'stacked'} title="Revenue by channel, 2026" />
    </>
  )
}
