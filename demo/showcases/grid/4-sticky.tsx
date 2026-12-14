import { Button, DescriptionItem, DescriptionList, Grid, GridItem, Panel } from '@odium-ui/react'

const steps = ['Account', 'Workspace', 'Data sources', 'Dashboards', 'Alerts', 'Team']

export default function Sticky() {
  return (
    <Grid cols={12}>
      <GridItem spanCols={8}>
        <div className="stack">
          {steps.map((step, i) => (
            <Panel key={step} title={`${i + 1}. ${step}`}>
              <p className="text muted">Settings of this step. Scroll: the summary stays beside them.</p>
            </Panel>
          ))}
        </div>
      </GridItem>
      <GridItem spanCols={4} sticky>
        <Panel
          title="Summary"
          footer={
            <Button small main plain>
              Continue
            </Button>
          }
        >
          <DescriptionList>
            <DescriptionItem label="Steps" value={steps.length} />
            <DescriptionItem label="Done" value="2" />
          </DescriptionList>
        </Panel>
      </GridItem>
    </Grid>
  )
}
