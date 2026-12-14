import { DollarSign } from 'lucide-react'
import { Grid, GridItem, ProgressBar, StatCard } from '@odium-ui/react'

export default function ExtraContent() {
  return (
    <Grid cols={2}>
      <GridItem>
        <StatCard label="Revenue" value="$48,210" delta={12.4} caption="vs last month" icon={<DollarSign />} main>
          <ProgressBar value={48210} max={60000} label="Quarter goal" valueText="80% of $60,000" showValue />
        </StatCard>
      </GridItem>
    </Grid>
  )
}
