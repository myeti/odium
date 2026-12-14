import { Field, StringInput, Suggestions } from '@odium-ui/react'
import { MapPin } from 'lucide-react'

const cities = ['Paris', 'Lyon', 'Marseille', 'Toulouse', 'Nice', 'Nantes', 'Bordeaux', 'Lille', 'Rennes', 'Reims']

export default function StaticList() {
  return (
    <Field label="City" hint="5 suggestions at most">
      <StringInput name="city" icon={<MapPin />} />
      <Suggestions items={cities} limit={5} />
    </Field>
  )
}
