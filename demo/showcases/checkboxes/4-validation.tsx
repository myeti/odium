import { useState, type FormEvent } from 'react'
import { z } from 'zod'
import { Button, Checkboxes, Field, Grid, GridItem } from '@odium-ui/react'

export default function Validation() {
  const [channels, setChannels] = useState<string[]>([])
  const [interests, setInterests] = useState<string[]>([])
  const [submitted, setSubmitted] = useState('')

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setSubmitted(JSON.stringify([...data.entries()]))
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <Grid cols={2}>
        <GridItem>
          <Field label="Notify me by" hint="Required">
            <Checkboxes
              value={channels}
              onChange={setChannels}
              name="channels"
              options={['Email', 'SMS', 'Push']}
              required
              requiredMessage="Pick at least one channel"
            />
          </Field>
        </GridItem>
        <GridItem>
          <Field label="Interests" hint="At least 2 (zod)">
            <Checkboxes
              value={interests}
              onChange={setInterests}
              name="interests"
              options={['Design', 'Engineering', 'Marketing', 'Sales']}
              schema={z.array(z.string()).min(2, 'Pick at least 2 interests')}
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
