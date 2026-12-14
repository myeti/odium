import { FileText } from 'lucide-react'
import { Button, Grid, GridItem, MediaCard } from '@odium-ui/react'

// Gradient covers as inline SVG: no network images in the demo.
const cover = (from: string, to: string) =>
  'data:image/svg+xml,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 9"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs><rect width="16" height="9" fill="url(#g)"/></svg>`,
  )

export default function Basic() {
  return (
    <Grid cols={3}>
      <GridItem>
        <MediaCard
          title="Quarterly review"
          text="Revenue, churn and the roadmap for Q1, in twelve slides."
          image={cover('#98a6ff', '#c99bf0')}
          footer={
            <>
              <Button small soft>
                Share
              </Button>
              <Button small main plain>
                Open
              </Button>
            </>
          }
        />
      </GridItem>
      <GridItem>
        <MediaCard
          title="Data pipeline"
          text="Ingestion, cleaning and aggregation jobs, every hour."
          image={cover('#3ccf8e', '#5ccfe6')}
          footer={
            <Button small soft iconLeft={<FileText />}>
              Details
            </Button>
          }
        />
      </GridItem>
      <GridItem>
        <MediaCard title="Without an image" text="The body and the footer only." />
      </GridItem>
    </Grid>
  )
}
