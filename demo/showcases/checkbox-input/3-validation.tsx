import { useState, type FormEvent } from 'react'
import { Button, CheckboxInput, Field } from '@odium-ui/react'

export default function Validation() {
  const [terms, setTerms] = useState(false)
  const [newsletter, setNewsletter] = useState(true)
  const [submitted, setSubmitted] = useState('')

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setSubmitted(JSON.stringify(Object.fromEntries(data)))
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <Field>
        <CheckboxInput value={terms} onChange={setTerms} name="terms" required>
          I accept the <a href="#terms">terms of service</a>
        </CheckboxInput>
      </Field>
      <Field>
        <CheckboxInput
          value={newsletter}
          onChange={setNewsletter}
          name="newsletter"
          label="Send me the monthly newsletter"
        />
      </Field>
      <div className="stack row">
        <Button type="submit" main plain>
          Create account
        </Button>
        <output className="text muted small">{submitted}</output>
      </div>
    </form>
  )
}
