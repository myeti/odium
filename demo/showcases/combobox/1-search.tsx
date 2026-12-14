import { useState } from 'react'
import { Globe } from 'lucide-react'
import { Combobox, Field } from '@odium-ui/react'

const countries = [
  { label: 'Belgium', value: 'be' },
  { label: 'Brazil', value: 'br' },
  { label: 'Canada', value: 'ca' },
  { label: "Côte d'Ivoire", value: 'ci' },
  { label: 'Curaçao', value: 'cw' },
  { label: 'France', value: 'fr' },
  { label: 'Germany', value: 'de' },
  { label: 'Italy', value: 'it' },
  { label: 'Japan', value: 'jp' },
  { label: 'Réunion', value: 're' },
  { label: 'São Tomé and Príncipe', value: 'st' },
  { label: 'Spain', value: 'es' },
  { label: 'Switzerland', value: 'ch' },
  { label: 'Türkiye', value: 'tr' },
  { label: 'United Kingdom', value: 'gb' },
  { label: 'United States', value: 'us' },
]

export default function Search() {
  const [country, setCountry] = useState<string | null>('fr')

  return (
    <Field label="Country" hint={`Try “cote” · value: ${country}`}>
      <Combobox
        value={country}
        onChange={setCountry}
        name="country"
        options={countries}
        icon={<Globe />}
        placeholder="Search a country"
      />
    </Field>
  )
}
