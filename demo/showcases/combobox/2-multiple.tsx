import { useState } from 'react'
import { Combobox, Field } from '@odium-ui/react'

const stack = ['Vue', 'React', 'Svelte', 'Angular', 'TypeScript', 'JavaScript', 'Rust', 'Go', 'Python', 'Kotlin']

export default function Multiple() {
  const [languages, setLanguages] = useState<string[]>(['Vue', 'TypeScript'])

  return (
    <Field label="Stack" hint={languages.join(', ') || 'None'}>
      <Combobox
        value={languages}
        onChange={setLanguages}
        name="stack"
        options={stack}
        multiple
        placeholder="Add a technology…"
      />
    </Field>
  )
}
