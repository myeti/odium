import { Grid, GridItem, PieChart } from '@odium-ui/react'

const browsers = [
  { label: 'Chrome', value: 6420 },
  { label: 'Safari', value: 2310 },
  { label: 'Firefox', value: 740 },
  { label: 'Other', value: 530, color: 'var(--od-color-border-strong)' },
]
const answers = [
  { label: 'Yes', value: 72, color: 'var(--od-color-success)' },
  { label: 'No', value: 28, color: 'var(--od-color-danger)' },
]

export default function ColorsAndLegend() {
  return (
    <Grid cols={2}>
      <GridItem>
        <PieChart items={browsers} title="Sessions by browser" size="10rem" />
      </GridItem>
      <GridItem>
        <PieChart items={answers} legend={false} title="Would recommend: 72% yes, 28% no" size="10rem" />
      </GridItem>
    </Grid>
  )
}
