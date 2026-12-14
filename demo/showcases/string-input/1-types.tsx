import { useState } from 'react'
import { Field, Grid, GridItem, StringInput } from '@odium-ui/react'

export default function Types() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [website, setWebsite] = useState('')
  const [phone, setPhone] = useState('')
  const [query, setQuery] = useState('')

  return (
    <Grid cols={2}>
      <GridItem>
        <Field label="Name" hint="text">
          <StringInput value={name} onChange={setName} name="name" autoComplete="name" placeholder="Ada Lovelace" />
        </Field>
      </GridItem>
      <GridItem>
        <Field label="Email" hint="email">
          <StringInput
            value={email}
            onChange={setEmail}
            name="email"
            type="email"
            autoComplete="email"
            placeholder="ada@acme.dev"
          />
        </Field>
      </GridItem>
      <GridItem>
        <Field label="Website" hint="url">
          <StringInput
            value={website}
            onChange={setWebsite}
            name="website"
            type="url"
            autoComplete="url"
            placeholder="https://acme.dev"
          />
        </Field>
      </GridItem>
      <GridItem>
        <Field label="Phone" hint="tel">
          <StringInput
            value={phone}
            onChange={setPhone}
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+33 1 23 45 67 89"
          />
        </Field>
      </GridItem>
      <GridItem spanCols={2}>
        <Field label="Search" hint="search">
          <StringInput
            value={query}
            onChange={setQuery}
            name="q"
            type="search"
            placeholder="Reports, people, settings…"
          />
        </Field>
      </GridItem>
    </Grid>
  )
}
