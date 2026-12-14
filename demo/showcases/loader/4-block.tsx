import { useState } from 'react'
import { EmptyState, Grid, GridItem, Loader, Panel } from '@odium-ui/react'

export default function Block() {
  const [loading] = useState(true)

  return (
    <Grid cols={2}>
      <GridItem>
        <Panel title="Revenue" subtitle="Last 30 days" aria-busy={loading || undefined}>
          <EmptyState small title="Chart" />
          {loading && <Loader block label="Loading revenue…" />}
        </Panel>
      </GridItem>
      <GridItem>
        <Panel title="Small" aria-busy="true">
          <EmptyState small title="Any positioned box" />
          <Loader block size="small" />
        </Panel>
      </GridItem>
    </Grid>
  )
}
