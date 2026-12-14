import { ColumnChart, Grid, GridItem } from '@odium-ui/react'

const months = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const euros = new Intl.NumberFormat('en', { style: 'currency', currency: 'EUR', notation: 'compact' })
const revenue = [{ name: 'Revenue', values: [63900, 59200, 68400, 72100, 79800, 91200] }]
const uptime = [{ name: 'Uptime', values: [99.2, 97.8, 99.9, 98.6, 99.5, 99.97] }]

export default function Formats() {
  return (
    <Grid cols={2}>
      <GridItem>
        <ColumnChart
          labels={months}
          series={revenue}
          format={(v) => euros.format(v)}
          title="Revenue per month"
          height="12rem"
        />
      </GridItem>
      <GridItem>
        <ColumnChart
          labels={months}
          series={uptime}
          format={(v) => `${v}%`}
          min={0}
          max={100}
          title="Uptime per month"
          height="12rem"
        />
      </GridItem>
    </Grid>
  )
}
