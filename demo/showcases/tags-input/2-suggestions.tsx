import { useState } from 'react'
import { Field, Suggestions, TagsInput } from '@odium-ui/react'

const languages = ['Vue', 'React', 'Svelte', 'Angular', 'TypeScript', 'JavaScript', 'Rust', 'Go', 'Python', 'Kotlin']

export default function SuggestionsExample() {
  const [skills, setSkills] = useState(['Vue', 'TypeScript'])

  return (
    <Field label="Skills" hint="Type or pick">
      <TagsInput value={skills} onChange={setSkills} name="skills" placeholder="Add a skill…" />
      <Suggestions items={languages} />
    </Field>
  )
}
