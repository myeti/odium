import { Grid, GridItem, Panel } from '@odium-ui/react'

export default function ByWidth() {
  return (
    <Grid>
      <GridItem spanCols={0} spanColsLarge={3}>
        <Panel title="Folders" subtitle="Large containers only" />
      </GridItem>
      <GridItem spanCols={5} spanColsLarge={4}>
        <Panel title="List" subtitle="5 columns, then 4" />
      </GridItem>
      <GridItem spanCols={7} spanColsLarge={5}>
        <Panel title="Detail" subtitle="7 columns, then 5" />
      </GridItem>
    </Grid>
  )
}
