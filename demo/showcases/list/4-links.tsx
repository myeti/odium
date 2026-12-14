import { EllipsisVertical, FileText, Server } from 'lucide-react'
import { Button, List, ListItem } from '@odium-ui/react'

export default function Links() {
  return (
    <List divided>
      <ListItem
        title="API gateway"
        subtitle="3 instances"
        icon={<Server />}
        to="?resource=gateway"
        meta="Degraded"
        actions={<Button small soft aria-label="More about API gateway" iconLeft={<EllipsisVertical />} />}
      />
      <ListItem title="Monthly report.pdf" subtitle="2.4 MB" icon={<FileText />} to="?resource=report" meta="Dec 1" />
    </List>
  )
}
