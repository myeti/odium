import { useState, type FormEvent } from 'react'
import { z } from 'zod'
import { Button, Field, Grid, GridItem, Radioboxes } from '@odium-ui/react'

const contactSchema = z
  .string('Choose a contact method')
  .refine((v) => v !== 'Mail', 'Mail is not available in your region')

export default function Validation() {
  const [billing, setBilling] = useState<string | null>(null)
  const [contact, setContact] = useState<string | null>(null)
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
          <Field label="Billing" hint="Required">
            <Radioboxes value={billing} onChange={setBilling} name="billing" options={['Monthly', 'Yearly']} required />
          </Field>
        </GridItem>
        <GridItem>
          <Field label="Preferred contact" hint="zod schema">
            <Radioboxes
              value={contact}
              onChange={setContact}
              name="contact"
              options={['Email', 'Phone', 'Mail']}
              schema={contactSchema}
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
