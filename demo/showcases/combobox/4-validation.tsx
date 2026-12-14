import { useState, type FormEvent } from 'react'
import { Button, Combobox, Field, Grid, GridItem } from '@odium-ui/react'

const people = ['Ada Lovelace', 'Grace Hopper', 'Alan Turing', 'Linus Torvalds', 'Margaret Hamilton']

export default function Validation() {
  const [team, setTeam] = useState<string | null>(null)
  const [reviewers, setReviewers] = useState<string[]>([])
  const [submitted, setSubmitted] = useState('')

  function reset() {
    setTeam(null)
    setReviewers([])
    setSubmitted('')
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setSubmitted(JSON.stringify([...data.entries()]))
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <Grid cols={2}>
        <GridItem>
          <Field label="Team">
            <Combobox
              value={team}
              onChange={setTeam}
              name="team"
              options={['Design', 'Engineering', 'Marketing', 'Sales']}
              required
            />
          </Field>
        </GridItem>
        <GridItem>
          <Field label="Reviewers" hint="At least one">
            <Combobox
              value={reviewers}
              onChange={setReviewers}
              name="reviewers"
              options={people}
              multiple
              clearable
              required
              requiredMessage="Pick at least one reviewer"
            />
          </Field>
        </GridItem>
      </Grid>
      <div className="stack row">
        <Button type="submit" main plain>
          Submit
        </Button>
        <Button type="button" onClick={reset}>
          Reset
        </Button>
        <output className="text muted small">{submitted}</output>
      </div>
    </form>
  )
}
