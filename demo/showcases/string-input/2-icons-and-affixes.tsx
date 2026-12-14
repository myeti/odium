import { AtSign, Search } from 'lucide-react'
import { Field, Grid, GridItem, StringInput } from '@odium-ui/react'

export default function IconsAndAffixes() {
  return (
    <Grid cols={2}>
      <GridItem>
        <Field label="Search">
          <StringInput name="search" type="search" icon={<Search />} placeholder="Search reports" />
        </Field>
      </GridItem>
      <GridItem>
        <Field label="Handle">
          <StringInput name="handle" icon={<AtSign />} placeholder="ada" />
        </Field>
      </GridItem>
      <GridItem spanCols={2}>
        <Field label="Workspace URL" hint="left and right slots">
          <StringInput name="workspace" left="https://" right=".acme.dev" />
        </Field>
      </GridItem>
    </Grid>
  )
}
