import { DonutChart } from '@odium-ui/react'

const tasks = [
  { label: 'Done', value: 68 },
  { label: 'In review', value: 14 },
  { label: 'To do', value: 18 },
]

export default function CenterAndThickness() {
  return (
    <DonutChart
      items={tasks}
      thickness={0.18}
      title="Sprint progress"
      description="68% of the tasks are done."
      size="10rem"
      center={
        <>
          <span className="donut-chart_total">68%</span>
          <span className="donut-chart_total-label">done</span>
        </>
      }
    />
  )
}
