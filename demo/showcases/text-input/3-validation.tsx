import { useState, type FormEvent } from 'react'
import { z } from 'zod'
import { Button, Field, TextInput } from '@odium-ui/react'

const bioSchema = z.string().min(20, 'Write at least 20 characters').max(280, 'Keep it under 280 characters')

export default function Validation() {
  const [bio, setBio] = useState('')
  const [submitted, setSubmitted] = useState('')

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setSubmitted(JSON.stringify(Object.fromEntries(data)))
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <Field label="Bio" hint={`${bio.length} / 280`}>
        <TextInput
          value={bio}
          onChange={setBio}
          name="bio"
          schema={bioSchema}
          required
          placeholder="Tell us about yourself"
        />
      </Field>
      <div className="stack row">
        <Button type="submit" main plain>
          Save
        </Button>
        <output className="text muted small">{submitted}</output>
      </div>
    </form>
  )
}
