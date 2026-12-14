import { useState, type SubmitEvent } from 'react'
import { z } from 'zod'
import { Button, ColorInput, Field, Grid, GridItem } from '@odium-ui/react'

const dark = z.string().regex(/^$|^#[0-3]/, 'Pick a dark color')

export default function Validation() {
  const [text, setText] = useState('')
  const [background, setBackground] = useState('#f5b544')
  const [submitted, setSubmitted] = useState('')

  function onSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setSubmitted(JSON.stringify(Object.fromEntries(data)))
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <Grid cols={2}>
        <GridItem>
          <Field label="Text color" hint="Required">
            <ColorInput value={text} onChange={setText} name="text" placeholder="#rrggbb" required />
          </Field>
        </GridItem>
        <GridItem>
          <Field label="Background" hint="Optional, dark">
            <ColorInput
              value={background}
              onChange={setBackground}
              name="background"
              placeholder="#rrggbb"
              schema={dark}
              swatches={['#000', '#16171a', '#1d1e22', '#313238']}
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
