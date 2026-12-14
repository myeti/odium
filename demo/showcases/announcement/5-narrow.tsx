import { Announcement, Button, Grid, GridItem } from '@odium-ui/react'

export default function Narrow() {
  return (
    <Grid cols={3}>
      <GridItem>
        <Announcement
          warn
          title="Unsaved changes"
          dismissible
          actions={
            <>
              <Button small soft>
                Discard
              </Button>
              <Button small warn plain>
                Save
              </Button>
            </>
          }
        >
          Leave the page without saving?
        </Announcement>
      </GridItem>
    </Grid>
  )
}
