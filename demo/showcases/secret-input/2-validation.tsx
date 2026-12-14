import { useState, type FormEvent } from 'react'
import { z } from 'zod'
import { Button, Field, Grid, GridItem, SecretInput } from '@odium-ui/react'

const rules = z.string().min(12, 'Use at least 12 characters').regex(/\d/, 'Add at least one digit')

export default function Validation() {
  const [password, setPassword] = useState('')
  const [confirmation, setConfirmation] = useState('')
  const [submitted, setSubmitted] = useState('')

  const matches = z.string().refine((v) => v === password, "The passwords don't match")

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setSubmitted(JSON.stringify(Object.fromEntries(data)))
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <Grid cols={2}>
        <GridItem>
          <Field label="New password" hint="12 characters, one digit">
            <SecretInput
              value={password}
              onChange={setPassword}
              name="password"
              autoComplete="new-password"
              schema={rules}
              required
            />
          </Field>
        </GridItem>
        <GridItem>
          <Field label="Confirm password">
            <SecretInput
              value={confirmation}
              onChange={setConfirmation}
              name="confirmation"
              autoComplete="new-password"
              schema={matches}
              required
            />
          </Field>
        </GridItem>
      </Grid>
      <div className="stack row">
        <Button type="submit" main plain>
          Change password
        </Button>
        <output className="text muted small">{submitted}</output>
      </div>
    </form>
  )
}
