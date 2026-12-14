import { Heart, Server, Timer } from 'lucide-react'
import { Grid, GridItem, MetricCard } from '@odium-ui/react'

export default function Basic() {
  return (
    <Grid cols={3}>
      <GridItem>
        <MetricCard label="Health" icon={<Heart />} value="11" total="11" caption="All checks pass" />
      </GridItem>
      <GridItem>
        <MetricCard label="Instances" icon={<Server />} value="6" total="8" caption="2 stopped" />
      </GridItem>
      <GridItem>
        <MetricCard label="Uptime" icon={<Timer />} value="42 days" />
      </GridItem>
    </Grid>
  )
}
