import type { CSSProperties } from 'react'
import { Grid, GridItem, Panel } from '@odium-ui/react'

export default function Cols() {
  return (
    <>
      <Grid cols={3}>
        {[1, 2, 3].map((n) => (
          <GridItem key={n}>
            <Panel>1 of 3</Panel>
          </GridItem>
        ))}
      </Grid>
      <Grid cols={4} style={{ '--od-grid-gap': 'var(--od-space-s)' } as CSSProperties}>
        {[1, 2, 3, 4].map((n) => (
          <GridItem key={n}>
            <Panel>1 of 4, small gap</Panel>
          </GridItem>
        ))}
      </Grid>
    </>
  )
}
