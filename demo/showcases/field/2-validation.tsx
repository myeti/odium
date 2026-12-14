import { useState, type FormEvent } from 'react'
import { z } from 'zod'
import { Button, Field, Grid, GridItem, StringInput } from '@odium-ui/react'
import { AtSign } from 'lucide-react'

export default function Validation() {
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
              name="email"
              type="email"
              icon={<AtSign />}
              schema={z.email('Enter a valid email')}
              required
              placeholder="ada@acme.dev"
            />
          </Field>
        </GridItem>
        <GridItem>
          <Field label="Username" hint="3 to 16 letters or digits">
            <StringInput
              name="username"
              schema={z
                .string()
                .min(3, 'At least 3 characters')
                .max(16, '16 characters at most')
                .regex(/^[a-z0-9]*$/i, 'Letters and digits only')}
              required
            />
          </Field>
        </GridItem>
        <GridItem spanCols={2}>
          <Field label="Website" hint="Native constraint: type=url">
            <StringInput name="website" type="url" placeholder="https://acme.dev" />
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
