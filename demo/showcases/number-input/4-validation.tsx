import { useState, type FormEvent } from 'react'
import { z } from 'zod'
import { Button, Field, Grid, GridItem, NumberInput } from '@odium-ui/react'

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
          <Field label="Seats" hint="Required, 1 to 50">
            <NumberInput name="seats" min={1} max={50} required />
          </Field>
        </GridItem>
        <GridItem>
          <Field label="Monthly budget" hint="zod schema">
            <NumberInput
              name="budget"
              step={0.01}
              stepper={false}
              schema={z.number('Enter a budget').positive('Must be positive').max(10000, '€10,000 at most')}
              placeholder="0.00"
              right="€"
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
