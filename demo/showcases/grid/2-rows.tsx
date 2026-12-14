import { Grid, GridItem, Panel } from '@odium-ui/react'

export default function Rows() {
  return (
    <Grid cols={12}>
      <GridItem spanCols={8} spanRows={2}>
        <Panel title="Revenue" subtitle="span-cols 8 · span-rows 2">
          <p className="text muted">As tall as the two panels beside it.</p>
        </Panel>
      </GridItem>
      <GridItem spanCols={4}>
        <Panel title="Active users" subtitle="span-cols 4" />
      </GridItem>
      <GridItem spanCols={4}>
        <Panel title="Conversion" subtitle="span-cols 4" />
      </GridItem>
    </Grid>
  )
}
