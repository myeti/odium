import { useState } from 'react'
import { Button, Grid, GridItem, Toast } from '@odium-ui/react'

export default function Static() {
  const [closed, setClosed] = useState<string[]>([])
  const close = (name: string) => setClosed((names) => [...names, name])

  return (
    <>
      <Grid cols={2}>
        <GridItem>
          <div className="stack small">
            {!closed.includes('saved') && (
              <Toast title="Saved" message="Your changes are live." success onClose={() => close('saved')} />
            )}
            {!closed.includes('export') && (
              <Toast title="Exporting…" message="Preparing the PDF." loading onClose={() => close('export')} />
            )}
            {!closed.includes('archive') && (
              <Toast
                message="Report moved to the archive."
                action={
                  <Button className="toast_action" small>
                    Undo
                  </Button>
                }
                onClose={() => close('archive')}
              />
            )}
          </div>
        </GridItem>
      </Grid>
      {closed.length > 0 && (
        <div className="stack row">
          <Button small soft onClick={() => setClosed([])}>
            Show them again
          </Button>
        </div>
      )}
    </>
  )
}
