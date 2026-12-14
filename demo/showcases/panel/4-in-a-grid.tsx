import { Button, Grid, GridItem, Panel } from '@odium-ui/react'

export default function InAGrid() {
  return (
    <Grid cols={12}>
      <GridItem spanCols={4}>
        <Panel title="Active users" subtitle="Last 7 days">
          <p className="text muted">2,841 people opened a dashboard.</p>
        </Panel>
      </GridItem>
      <GridItem spanCols={4}>
        <Panel
          title="Danger zone"
          footer={
            <Button small danger plain>
              Delete workspace
            </Button>
          }
        >
          <p className="text muted">Deleting the workspace removes all its dashboards, for everyone.</p>
        </Panel>
      </GridItem>
      <GridItem spanCols={4}>
        <Panel>
          <p className="text muted">Body only: no header, no footer.</p>
        </Panel>
      </GridItem>
    </Grid>
  )
}
