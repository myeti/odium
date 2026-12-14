import { Plus, Search } from 'lucide-react'
import { Button, Field, Grid, GridItem, StringInput, Toolbar } from '@odium-ui/react'

export default function Small() {
  return (
    <>
      <Grid cols={2}>
        <GridItem>
          <Field label="Default">
            <StringInput name="default" placeholder="2.5rem high" />
          </Field>
        </GridItem>
        <GridItem>
          <Field label="Small">
            <StringInput small name="small" placeholder="2rem high" />
          </Field>
        </GridItem>
      </Grid>
      <Toolbar
        label="Filters"
        small
        end={
          <Button main plain iconLeft={<Plus />}>
            New
          </Button>
        }
      >
        <StringInput type="search" icon={<Search />} aria-label="Search" placeholder="Search…" />
      </Toolbar>
    </>
  )
}
