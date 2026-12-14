import { DescriptionItem, DescriptionList, Grid, GridItem, StringInput } from '@odium-ui/react'

const tones = [
  { name: 'Default', props: {} },
  { name: 'Main', props: { main: true } },
  { name: 'Danger', props: { danger: true } },
  { name: 'Warn', props: { warn: true } },
  { name: 'Success', props: { success: true } },
  { name: 'Invert', props: { invert: true } },
]
const appearances = [
  { name: 'Default', props: {} },
  { name: 'Soft', props: { soft: true } },
  { name: 'Plain', props: { plain: true } },
]

export default function Tones() {
  return (
    <DescriptionList inline>
      {tones.map((tone) => (
        <DescriptionItem key={tone.name} label={tone.name}>
          <Grid cols={3}>
            {appearances.map((appearance) => (
              <GridItem key={appearance.name}>
                <StringInput
                  {...tone.props}
                  {...appearance.props}
                  aria-label={`${tone.name}, ${appearance.name}`}
                  placeholder={appearance.name}
                />
              </GridItem>
            ))}
          </Grid>
        </DescriptionItem>
      ))}
    </DescriptionList>
  )
}
