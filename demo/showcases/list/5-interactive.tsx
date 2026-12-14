import { Bell, Folder, Mail } from 'lucide-react'
import { Grid, GridItem, List, ListItem } from '@odium-ui/react'

const folders = [
  { name: 'Inbox', icon: <Mail />, count: '12' },
  { name: 'Notifications', icon: <Bell />, count: '3' },
  { name: 'Documents', icon: <Folder />, count: '128' },
]

export default function Interactive() {
  const current = new URLSearchParams(location.search).get('folder') ?? 'Inbox'

  return (
    <Grid cols={3}>
      <GridItem>
        <List interactive compact>
          {folders.map((f) => (
            <ListItem
              key={f.name}
              title={f.name}
              icon={f.icon}
              meta={f.count}
              to={`?folder=${f.name}`}
              selected={current === f.name}
            />
          ))}
        </List>
      </GridItem>
    </Grid>
  )
}
