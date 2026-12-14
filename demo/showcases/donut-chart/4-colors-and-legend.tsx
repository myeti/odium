import { DonutChart, Grid, GridItem } from '@odium-ui/react'

const tasks = [
  { label: 'Done', value: 68, color: 'var(--od-color-success)' },
  { label: 'In review', value: 14 },
  { label: 'To do', value: 18, color: 'var(--od-color-border-strong)' },
]
const storage = [
  { label: 'Used', value: 412, color: 'var(--od-color-warning)' },
  { label: 'Free', value: 100, color: 'var(--od-color-border-strong)' },
]

export default function ColorsAndLegend() {
  return (
    <Grid cols={2}>
      <GridItem>
        <DonutChart items={tasks} title="Sprint progress" size="10rem" />
      </GridItem>
      <GridItem>
        <DonutChart
          items={storage}
          legend={false}
          format={(v) => `${v} GB`}
          title="Storage: 412 of 512 GB used"
          totalLabel="Capacity"
          size="8rem"
        />
      </GridItem>
    </Grid>
  )
}
