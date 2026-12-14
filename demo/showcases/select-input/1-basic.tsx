import { Globe } from 'lucide-react'
import { Field, Grid, GridItem, SelectInput } from '@odium-ui/react'

const countries = [
  { label: 'France', value: 'fr' },
  { label: 'Germany', value: 'de' },
  { label: 'Spain', value: 'es' },
  { label: 'Italy', value: 'it' },
  { label: 'Belgium (coming soon)', value: 'be', disabled: true },
]

export default function Basic() {
  return (
    <Grid cols={2}>
      <GridItem>
        <Field label="Role" hint="Plain string options">
          <SelectInput name="role" options={['Viewer', 'Editor', 'Admin']} placeholder="Select…" />
        </Field>
      </GridItem>
      <GridItem>
        <Field label="Country" hint="Labels, values, a disabled option">
          <SelectInput defaultValue="fr" name="country" options={countries} icon={<Globe />} />
        </Field>
      </GridItem>
    </Grid>
  )
}
