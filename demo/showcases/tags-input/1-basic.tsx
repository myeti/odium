import { useState } from 'react'
import { Hash } from 'lucide-react'
import { Field, TagsInput } from '@odium-ui/react'

export default function Basic() {
  const [keywords, setKeywords] = useState(['dashboard', 'charts'])

  return (
    <Field label="Keywords" hint={`${keywords.length} tags`}>
      <TagsInput value={keywords} onChange={setKeywords} name="keywords" icon={<Hash />} placeholder="Add a keyword…" />
    </Field>
  )
}
