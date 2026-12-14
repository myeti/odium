import { useState, type FormEvent } from 'react'
import { z } from 'zod'
import { Button, Field, Grid, GridItem, StringInput } from '@odium-ui/react'

export default function Validation() {
  const [email, setEmail] = useState('')
  const [slug, setSlug] = useState('')
  const [submitted, setSubmitted] = useState('')

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setSubmitted(JSON.stringify(Object.fromEntries(data)))
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <Grid cols={2}>
        <GridItem>
          <Field label="Email" hint="Required, zod schema">
            <StringInput
              value={email}
              onChange={setEmail}
              name="email"
              type="email"
              schema={z.email('Enter a valid email')}
              required
              placeholder="ada@acme.dev"
            />
          </Field>
        </GridItem>
        <GridItem>
          <Field label="Project slug" hint="Native pattern">
            <StringInput
              value={slug}
              onChange={setSlug}
              name="slug"
              pattern="[a-z0-9-]+"
              title="Lowercase letters, digits and dashes"
              placeholder="q4-report"
            />
          </Field>
        </GridItem>
      </Grid>
      <div className="stack row">
        <Button type="submit" main plain>
          Submit
        </Button>
        <output className="text muted small">{submitted}</output>
      </div>
    </form>
  )
}
