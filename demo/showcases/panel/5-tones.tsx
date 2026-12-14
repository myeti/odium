import { Grid, GridItem, Panel } from '@odium-ui/react'

export default function Tones() {
  return (
    <Grid cols={3}>
      <GridItem>
        <Panel main title="Main" subtitle="Default appearance">
          <p className="text muted">Lit from below, neon border and halo.</p>
        </Panel>
      </GridItem>
      <GridItem>
        <Panel main soft title="Main" subtitle="Soft">
          <p className="text muted">Lit from below, no border.</p>
        </Panel>
      </GridItem>
      <GridItem>
        <Panel main plain title="Main" subtitle="Plain">
          <p>Solid background, contrasting text.</p>
        </Panel>
      </GridItem>
      <GridItem>
        <Panel success soft title="Success" subtitle="Soft">
          <p className="text muted">Backups are up to date.</p>
        </Panel>
      </GridItem>
      <GridItem>
        <Panel warn title="Warn" subtitle="Default appearance">
          <p className="text muted">Your trial ends in 3 days.</p>
        </Panel>
      </GridItem>
      <GridItem>
        <Panel danger plain title="Danger" subtitle="Plain">
          <p>Payment failed: update your card.</p>
        </Panel>
      </GridItem>
    </Grid>
  )
}
