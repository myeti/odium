import { useState } from 'react'
import { CheckboxInput, Field } from '@odium-ui/react'

export default function Basic() {
  const [newsletter, setNewsletter] = useState(true)
  const [terms, setTerms] = useState(false)

  return (
    <>
      <Field>
        <CheckboxInput
          value={newsletter}
          onChange={setNewsletter}
          name="newsletter"
          label="Send me the monthly newsletter"
        />
      </Field>
      <Field>
        <CheckboxInput value={terms} onChange={setTerms} name="terms">
          I accept the <a href="#terms">terms of service</a>
        </CheckboxInput>
      </Field>
    </>
  )
}
