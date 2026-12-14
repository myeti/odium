import { useState, type FormEvent } from 'react'
import { z } from 'zod'
import { Button, Field, Grid, GridItem, TagsInput } from '@odium-ui/react'

const keywordsSchema = z.array(z.string().max(20, 'Keywords are 20 characters max')).max(5, 'At most 5 keywords')
const recipientsSchema = z.array(z.email('Each recipient must be an email'))

export default function Validation() {
  const [keywords, setKeywords] = useState<string[]>([])
  const [recipients, setRecipients] = useState<string[]>([])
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
          <Field label="Keywords" hint="At most 5">
            <TagsInput
              value={keywords}
              onChange={setKeywords}
              name="keywords"
              schema={keywordsSchema}
              placeholder="dashboard, charts…"
            />
          </Field>
        </GridItem>
        <GridItem>
          <Field label="Recipients" hint="Emails">
            <TagsInput
              value={recipients}
              onChange={setRecipients}
              name="recipients"
              separators={['Enter', ' ', ',']}
              schema={recipientsSchema}
              required
              requiredMessage="Add at least one recipient"
              placeholder="ada@acme.dev"
            />
          </Field>
        </GridItem>
      </Grid>
      <div className="stack row">
        <Button type="submit" main plain>
          Send
        </Button>
        <output className="text muted small">{submitted}</output>
      </div>
    </form>
  )
}
