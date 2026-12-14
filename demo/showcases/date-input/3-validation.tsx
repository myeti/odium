import { useMemo, useState, type FormEvent } from 'react'
import { z } from 'zod'
import { Button, DateInput, Field, Grid, GridItem } from '@odium-ui/react'

const today = new Date().toISOString().slice(0, 10)
const startSchema = z.iso.date('Pick a date').refine((d) => d >= today, 'Must be today or later')

export default function Validation() {
  const [start, setStart] = useState('')
  const [end, setEnd] = useState('')
  const [submitted, setSubmitted] = useState('')

  const endSchema = useMemo(
    () => z.iso.date('Pick a date').refine((d) => !start || d > start, 'Must be after the start date'),
    [start],
  )

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setSubmitted(JSON.stringify(Object.fromEntries(data)))
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <Grid cols={2}>
        <GridItem>
          <Field label="Start" hint="Today or later">
            <DateInput value={start} onChange={setStart} name="start" min={today} schema={startSchema} required />
          </Field>
        </GridItem>
        <GridItem>
          <Field label="End" hint="After the start">
            <DateInput value={end} onChange={setEnd} name="end" min={start || today} schema={endSchema} required />
          </Field>
        </GridItem>
      </Grid>
      <div className="stack row">
        <Button type="submit" main plain>
          Book
        </Button>
        <output className="text muted small">{submitted}</output>
      </div>
    </form>
  )
}
