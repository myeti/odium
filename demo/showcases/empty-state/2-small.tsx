import { SearchX } from 'lucide-react'
import { EmptyState, Grid, GridItem } from '@odium-ui/react'

export default function Small() {
  return (
    <Grid cols={2}>
      <GridItem>
        <EmptyState small icon={<SearchX />} title="No results" description="Try another word or remove a filter." />
      </GridItem>
      <GridItem>
        <EmptyState small title="You’re all caught up" />
      </GridItem>
    </Grid>
  )
}
