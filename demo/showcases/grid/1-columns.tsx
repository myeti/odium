import { Grid, GridItem, Panel } from '@odium-ui/react'

export default function Columns() {
  return (
    <Grid cols={12}>
      {[1, 2, 3, 4].map((n) => (
        <GridItem key={n} spanCols={3}>
          <Panel>span-cols 3</Panel>
        </GridItem>
      ))}
      <GridItem spanCols={8}>
        <Panel>span-cols 8</Panel>
      </GridItem>
      <GridItem spanCols={4}>
        <Panel>span-cols 4</Panel>
      </GridItem>
      <GridItem spanCols={6}>
        <Panel>span-cols 6</Panel>
      </GridItem>
      <GridItem spanCols={6}>
        <Panel>span-cols 6</Panel>
      </GridItem>
    </Grid>
  )
}
