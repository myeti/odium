import { Grid, GridItem, MetricCard } from '@odium-ui/react'

const tones = [
  { label: 'Main', props: { main: true }, progress: 40 },
  { label: 'Success', props: { success: true }, progress: 100 },
  { label: 'Warn', props: { warn: true }, progress: 82 },
  { label: 'Danger', props: { danger: true }, progress: 97 },
  { label: 'Invert', props: { invert: true }, progress: 60 },
]

export default function Tones() {
  return (
    <Grid cols={5}>
      {tones.map((tone) => (
        <GridItem key={tone.label}>
          <MetricCard {...tone.props} label={tone.label} value={`${tone.progress}%`} progress={tone.progress} />
        </GridItem>
      ))}
    </Grid>
  )
}
