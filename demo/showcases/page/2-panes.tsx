import type { CSSProperties } from 'react'
import { Badge, Grid, GridItem, List, ListItem, Panel } from '@odium-ui/react'

const items = Array.from({ length: 24 }, (_, i) => ({
  id: i + 1,
  title: `Event #${4120 - i}`,
  subtitle: ['Deploy finished', 'Backup completed', 'Login from a new device', 'Quota at 80%'][i % 4],
  meta: `${(i % 12) + 1}:0${i % 6} PM`,
}))

export default function Panes() {
  // The selected item follows the link (?event=…), as rows are links.
  const event = new URLSearchParams(window.location.search).get('event')
  const selected = items.find((item) => String(item.id) === event) ?? items[0]

  return (
    // A documented custom property, standing in for the screen's height.
    <Grid cols={12} style={{ '--od-grid-row-height': '22rem' } as CSSProperties}>
      <GridItem spanCols={5}>
        <Panel title="Events" subtitle="24 today" scroll>
          <List divided interactive compact>
            {items.map((item) => (
              <ListItem
                key={item.id}
                title={item.title}
                subtitle={item.subtitle}
                meta={item.meta}
                selected={item.id === selected.id}
                to={`?event=${item.id}`}
              />
            ))}
          </List>
        </Panel>
      </GridItem>
      <GridItem spanCols={7}>
        <Panel
          title={selected.title}
          subtitle={selected.subtitle}
          scroll
          header={<Badge success dot label="Resolved" />}
        >
          <div className="stack">
            {Array.from({ length: 6 }, (_, n) => (
              <p key={n} className="text">
                Details of the event, long enough to scroll: what happened, where, and what was done about it. The
                header stays while this text scrolls.
              </p>
            ))}
          </div>
        </Panel>
      </GridItem>
    </Grid>
  )
}
