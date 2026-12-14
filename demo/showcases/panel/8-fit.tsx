import { Grid, GridItem, List, ListItem, Panel } from '@odium-ui/react'

const people = [
  { name: 'Ada Lovelace', role: 'Product lead', meta: 'Online' },
  { name: 'Grace Hopper', role: 'Engineering manager', meta: 'Busy' },
  { name: 'Alan Turing', role: 'Support engineer', meta: 'Away' },
]

export default function Fit() {
  const rows = people.map((person) => (
    <ListItem key={person.name} avatar title={person.name} subtitle={person.role} meta={person.meta} />
  ))

  return (
    <Grid cols={2}>
      <GridItem>
        <Panel title="Team" subtitle="Default: padded">
          <List divided interactive>
            {rows}
          </List>
        </Panel>
      </GridItem>
      <GridItem>
        <Panel title="Team" subtitle="fit: edge to edge" fit>
          <List divided interactive>
            {rows}
          </List>
        </Panel>
      </GridItem>
    </Grid>
  )
}
