import { Button, Grid, GridItem, MediaCard } from '@odium-ui/react'

// Gradient covers as inline SVG: no network images in the demo.
const cover = (from: string, to: string) =>
  'data:image/svg+xml,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 9"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs><rect width="16" height="9" fill="url(#g)"/></svg>`,
  )

export default function Link() {
  return (
    <Grid cols={3}>
      <GridItem>
        <MediaCard
          title="Customers"
          text="Every account, its plan and its activity."
          image={cover('#98a6ff', '#5ccfe6')}
          to="/customers"
        />
      </GridItem>
      <GridItem>
        <MediaCard
          title="Your profile"
          text="Name, picture and notification settings."
          image={cover('#f5b544', '#ff8585')}
          to="/profile"
          footer={
            <Button small soft>
              Share
            </Button>
          }
        />
      </GridItem>
    </Grid>
  )
}
