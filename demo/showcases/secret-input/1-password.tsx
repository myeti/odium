import { useState } from 'react'
import { Lock } from 'lucide-react'
import { Field, Grid, GridItem, SecretInput } from '@odium-ui/react'

export default function Password() {
  const [current, setCurrent] = useState('')
  const [next, setNext] = useState('')

  return (
    <Grid cols={2}>
      <GridItem>
        <Field label="Current password">
          <SecretInput value={current} onChange={setCurrent} name="current-password" autoComplete="current-password" />
        </Field>
      </GridItem>
      <GridItem>
        <Field label="New password" hint="With an icon">
          <SecretInput
            value={next}
            onChange={setNext}
            name="new-password"
            autoComplete="new-password"
            icon={<Lock />}
          />
        </Field>
      </GridItem>
    </Grid>
  )
}
