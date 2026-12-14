import { Disclosure, Grid, GridItem, Heading, QuickMenu } from '@odium-ui/react'

export default function Collected() {
  return (
    <Grid cols={3}>
      <GridItem spanCols={2}>
        <div id="quick-menu-sample" className="stack">
          <Heading level={4} title="Getting started" />
          <p className="text muted">Install the package and import its styles.</p>
          <Heading level={4} title="Your first page" />
          <p className="text muted">A MainMenu, a Page and a PageHeader.</p>
          <Disclosure title="Going further">
            <div className="stack">
              <Heading level={4} title="Theming" />
              <p className="text muted">Colors and fonts are custom properties.</p>
            </div>
          </Disclosure>
        </div>
      </GridItem>
      <GridItem>
        <QuickMenu target="#quick-menu-sample" selector="h4" title="In this sample" />
      </GridItem>
    </Grid>
  )
}
