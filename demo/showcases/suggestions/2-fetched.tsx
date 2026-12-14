import { Field, StringInput, Suggestions } from '@odium-ui/react'

const countries = [
  { name: 'France', code: 'FR' },
  { name: 'Germany', code: 'DE' },
  { name: 'Spain', code: 'ES' },
  { name: 'Italy', code: 'IT' },
  { name: 'Portugal', code: 'PT' },
  { name: 'Belgium', code: 'BE' },
  { name: 'Netherlands', code: 'NL' },
  { name: 'Switzerland', code: 'CH' },
]

// Stands for an API call.
async function searchCountries(query: string) {
  await new Promise((resolve) => setTimeout(resolve, 200))
  return countries
    .filter((c) => c.name.toLowerCase().startsWith(query.toLowerCase()))
    .map((c) => ({ label: c.name, value: c.name, hint: c.code }))
}

export default function Fetched() {
  return (
    <Field label="Country" hint="From the first letter">
      <StringInput name="country" />
      <Suggestions onInput={searchCountries} minChars={1} debounce={250} />
    </Field>
  )
}
