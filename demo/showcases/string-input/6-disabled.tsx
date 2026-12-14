import { Field, Grid, GridItem, StringInput } from '@odium-ui/react'

export default function Disabled() {
  return (
    <Grid cols={2}>
      <GridItem>
        <Field label="Organization" hint="Disabled">
          <StringInput name="organization" value="Acme" disabled />
        </Field>
      </GridItem>
      <GridItem>
        <Field label="Workspace ID" hint="Read-only">
          <StringInput name="workspace-id" value="ws_8f3a21" readOnly />
        </Field>
      </GridItem>
    </Grid>
  )
}
