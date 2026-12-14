import { Cpu, HardDrive, Layers } from 'lucide-react'
import { Grid, GridItem, MetricCard } from '@odium-ui/react'

export default function Progress() {
  return (
    <Grid cols={3}>
      <GridItem>
        <MetricCard label="CPU" icon={<Cpu />} value="5.4%" progress={5.4} caption="4 cores · load 0.75" />
      </GridItem>
      <GridItem>
        <MetricCard label="Memory" icon={<Layers />} value="2.2 GB" total="7.6 GB" progress={29} caption="29% used" />
      </GridItem>
      <GridItem>
        <MetricCard
          label="Disk"
          icon={<HardDrive />}
          value="412 GB"
          total="500 GB"
          progress={82}
          warn
          caption="82% used"
        />
      </GridItem>
    </Grid>
  )
}
