import { Database } from 'lucide-react'
import { Badge, List, ListItem, ProgressCircle } from '@odium-ui/react'

export default function Leading() {
  return (
    <List divided>
      <ListItem title="Ada Lovelace" subtitle="Analyst" avatar meta="2 min ago" />
      <ListItem title="Production database" subtitle="PostgreSQL 17 · eu-west-1" icon={<Database />} meta="Healthy">
        <Badge success soft label="Primary" />
      </ListItem>
      <ListItem
        title="Backup"
        subtitle="Nightly, kept 30 days"
        meta="72%"
        leading={<ProgressCircle value={72} size="small" aria-label="Backup progress" />}
      />
    </List>
  )
}
