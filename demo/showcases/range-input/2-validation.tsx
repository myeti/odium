import { useState, type SubmitEvent } from 'react'
import { z } from 'zod'
import { Button, Field, RangeInput } from '@odium-ui/react'

const gap = z.tuple([z.number(), z.number()]).refine(([a, b]) => b - a >= 10, 'Pick a range of at least 10 years')

export default function Validation() {
  const [age, setAge] = useState<[number, number]>([25, 30])
  const [submitted, setSubmitted] = useState('')

  function onSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setSubmitted(JSON.stringify([...data.entries()]))
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <Field label="Age" hint="18 to 99, at least 10 years apart">
        <RangeInput value={age} onChange={setAge} name="age" min={18} max={99} schema={gap} />
      </Field>
      <div className="stack row">
        <Button type="submit" main plain>
          Submit
        </Button>
        <output className="text muted small">{submitted}</output>
      </div>
    </form>
  )
}
