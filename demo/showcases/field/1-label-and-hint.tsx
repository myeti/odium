import { Field, Grid, GridItem, StringInput } from '@odium-ui/react'

export default function LabelAndHint() {
  return (
    <Grid cols={2}>
      <GridItem>
        <Field label="Full name">
          <StringInput defaultValue="Ada Lovelace" name="name" autoComplete="name" />
        </Field>
      </GridItem>
      <GridItem>
        <Field label="Email" hint="Work address">
          <StringInput name="email" type="email" autoComplete="email" placeholder="ada@acme.dev" />
        </Field>
      </GridItem>
    </Grid>
  )
}
