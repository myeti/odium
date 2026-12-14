import { Field, Grid, GridItem, NumberInput, Suggestions, TagsInput } from '@odium-ui/react'

const languages = ['Vue', 'React', 'Svelte', 'Angular', 'TypeScript', 'JavaScript', 'Rust', 'Go', 'Python', 'Kotlin']

export default function OtherControls() {
  return (
    <Grid cols={2}>
      <GridItem>
        <Field label="Discount">
          <NumberInput name="discount" min={0} max={100} step={5} right="%" />
          <Suggestions items={['5', '10', '15', '20', '25', '50']} />
        </Field>
      </GridItem>
      <GridItem>
        <Field label="Skills">
          <TagsInput defaultValue={['Vue']} name="skills" placeholder="Add a skill…" />
          <Suggestions items={languages} />
        </Field>
      </GridItem>
    </Grid>
  )
}
