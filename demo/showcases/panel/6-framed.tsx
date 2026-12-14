import { Badge, Grid, GridItem, Panel, ProgressBar } from '@odium-ui/react'

export default function Framed() {
  return (
    <Grid cols={3}>
      <GridItem>
        <Panel
          framed
          warn
          title="Threat level"
          subtitle="Composite risk, now"
          header={<Badge warn outline label="High" />}
        >
          <div className="stack small">
            <ProgressBar warn value={69} label="Risk score" valueText="69 / 100" />
            <p className="text muted small">+7 in the last hour</p>
          </div>
        </Panel>
      </GridItem>
      <GridItem>
        <Panel framed success title="Blocked" subtitle="Last 24 hours">
          <p className="text strong">18,407 attacks</p>
          <p className="text muted small">99.8% of inbound traffic</p>
        </Panel>
      </GridItem>
      <GridItem>
        <Panel framed title="Uptime" subtitle="Untoned: muted brackets">
          <p className="text strong">99.98%</p>
          <p className="text muted small">Last 30 days</p>
        </Panel>
      </GridItem>
    </Grid>
  )
}
