import { DollarSign, Percent, Users } from 'lucide-react'
import { Grid, GridItem, StatCard } from '@odium-ui/react'

export default function Basic() {
  return (
    <Grid cols={3}>
      <GridItem>
        <StatCard label="Revenue" value="$48,210" delta={12.4} caption="vs last month" icon={<DollarSign />} />
      </GridItem>
      <GridItem>
        <StatCard label="Active users" value="2,841" delta={-3.1} caption="vs last week" icon={<Users />} />
      </GridItem>
      <GridItem>
        <StatCard label="Conversion" value="3.8%" delta={0} caption="vs last week" icon={<Percent />} />
      </GridItem>
    </Grid>
  )
}
