import { useState, type FormEvent } from 'react'
import { z } from 'zod'
import { Button, Field, Grid, GridItem, SelectInput } from '@odium-ui/react'

const priorities = [
  { label: 'Low', value: 1 },
  { label: 'Normal', value: 2 },
  { label: 'High', value: 3 },
  { label: 'Urgent', value: 4 },
]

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
          <Field label="Team" hint="Required">
            <SelectInput
              name="team"
              options={['Design', 'Engineering', 'Marketing', 'Sales']}
              placeholder="Choose a team"
              required
            />
          </Field>
        </GridItem>
        <GridItem>
          <Field label="Priority" hint="zod schema">
            <SelectInput
              defaultValue={4}
              name="priority"
              options={priorities}
              schema={z.number().max(3, 'Urgent requires a manager')}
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
