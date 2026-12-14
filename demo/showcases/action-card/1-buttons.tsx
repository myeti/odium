import { useState } from 'react'
import { FileText, Upload } from 'lucide-react'
import { ActionCard, Grid, GridItem } from '@odium-ui/react'

export default function Buttons() {
  const [clicks, setClicks] = useState(0)

  return (
    <>
      <Grid cols={2}>
        <GridItem>
          <ActionCard
            title="Import data"
            description="CSV, Excel or a database connection."
            icon={<Upload />}
            onClick={() => setClicks((c) => c + 1)}
          />
        </GridItem>
        <GridItem>
          <ActionCard
            title="New report"
            description="Start from a template."
            icon={<FileText />}
            onClick={() => setClicks((c) => c + 1)}
          />
        </GridItem>
      </Grid>
      <p className="text muted">Clicked {clicks} times.</p>
    </>
  )
}
