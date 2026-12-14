import { useState, type FormEvent } from 'react'
import { z } from 'zod'
import { Button, Field, Grid, GridItem, ToggleInput } from '@odium-ui/react'

const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const daysSchema = z.array(z.string()).min(3, 'Pick at least 3 days')

export default function Validation() {
  const [plan, setPlan] = useState<string | null>(null)
  const [days, setDays] = useState<string[]>(['Sat'])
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
          <Field label="Plan" hint="Required">
            <ToggleInput
              value={plan}
              onChange={setPlan}
              name="plan"
              options={['Starter', 'Team', 'Enterprise']}
              required
            />
          </Field>
        </GridItem>
        <GridItem>
          <Field label="On-call days" hint="At least 3 (zod)">
            <ToggleInput
              value={days}
              onChange={(value) => setDays(value)}
              name="days"
              options={weekDays}
              multiple
              schema={daysSchema}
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
