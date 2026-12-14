import { Grid, GridItem, PieChart } from '@odium-ui/react'

const plans = [
  { label: 'Starter', value: 412 },
  { label: 'Team', value: 236 },
  { label: 'Enterprise', value: 58 },
]

export default function SizeAndLayout() {
  return (
    <Grid cols={3}>
      <GridItem spanCols={2}>
        <PieChart items={plans} title="Customers by plan" size="8rem" />
      </GridItem>
      <GridItem>
        <PieChart items={plans} title="Customers by plan" size="8rem" />
      </GridItem>
    </Grid>
  )
}
