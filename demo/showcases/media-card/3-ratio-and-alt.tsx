import type { CSSProperties } from 'react'
import { Grid, GridItem, MediaCard } from '@odium-ui/react'

// A chart-like cover as inline SVG: no network images in the demo.
const bars =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4 3"><rect width="4" height="3" fill="#232838"/><rect x="0.5" y="1.6" width="0.6" height="1" fill="#98a6ff"/><rect x="1.7" y="1" width="0.6" height="1.6" fill="#98a6ff"/><rect x="2.9" y="0.4" width="0.6" height="2.2" fill="#3ccf8e"/></svg>',
  )

export default function RatioAndAlt() {
  return (
    <Grid cols={3}>
      <GridItem>
        <MediaCard
          title="Sign-ups"
          text="Three months of growth."
          image={bars}
          imageAlt="Columns rising from January to March"
          style={{ '--od-media-card-ratio': '4 / 3' } as CSSProperties}
        />
      </GridItem>
    </Grid>
  )
}
