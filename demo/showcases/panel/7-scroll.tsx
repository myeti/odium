import type { CSSProperties } from 'react'
import { Button, Grid, GridItem, Panel } from '@odium-ui/react'

export default function Scroll() {
  return (
    // A documented custom property: rows of a bounded height.
    <Grid cols={2} style={{ '--od-grid-row-height': '16rem' } as CSSProperties}>
      <GridItem>
        <Panel
          title="Release notes"
          subtitle="Scrolls inside"
          scroll
          footer={
            <Button small soft>
              Read all
            </Button>
          }
        >
          <div className="stack">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <p key={n} className="text">
                Version 2.{9 - n} — fixes and improvements.
              </p>
            ))}
          </div>
        </Panel>
      </GridItem>
      <GridItem>
        <Panel title="Without scroll" subtitle="Grows with its content">
          <p className="text muted">Short content: nothing to scroll.</p>
        </Panel>
      </GridItem>
    </Grid>
  )
}
