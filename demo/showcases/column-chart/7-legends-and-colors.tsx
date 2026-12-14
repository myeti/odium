import { ColumnChart, Grid, GridItem } from '@odium-ui/react'

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
const errors = [{ name: 'Failed jobs', values: [3, 7, 2, 12, 5], tone: 'danger' as const }]
const tickets = [
  { name: 'Opened', values: [42, 38, 51, 47, 33], tone: 'main' as const },
  { name: 'Target', values: [40, 40, 40, 40, 40], color: 'var(--od-color-border-strong)' },
]

export default function LegendsAndColors() {
  return (
    <Grid cols={2}>
      <GridItem>
        <ColumnChart labels={days} series={errors} legend title="Failed jobs per day" height="12rem" />
      </GridItem>
      <GridItem>
        <ColumnChart labels={days} series={tickets} grid={false} title="Tickets opened vs target" height="12rem" />
      </GridItem>
    </Grid>
  )
}
