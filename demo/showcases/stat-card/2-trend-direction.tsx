import { Activity, Clock, UserPlus } from 'lucide-react'
import { Grid, GridItem, StatCard } from '@odium-ui/react'

export default function TrendDirection() {
  return (
    <Grid cols={3}>
      <GridItem>
        <StatCard label="Response time" value="182 ms" delta={-8} invertTrend caption="down is good" icon={<Clock />} />
      </GridItem>
      <GridItem>
        <StatCard
          label="Error rate"
          value="0.42%"
          delta="+0.1 pt"
          invertTrend
          caption="vs yesterday"
          icon={<Activity />}
        />
      </GridItem>
      <GridItem>
        <StatCard
          label="Sign-ups"
          value="1,204"
          delta="No change"
          direction="flat"
          caption="vs last week"
          icon={<UserPlus />}
        />
      </GridItem>
    </Grid>
  )
}
