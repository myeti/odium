import { Bell, ChartLine, FileText, House, Settings, Users } from 'lucide-react'
import { Grid, GridItem, Nav, NavGroup, NavItem } from '@odium-ui/react'

export default function NavExample() {
  return (
    <Grid cols={2}>
      <GridItem>
        <Nav label="Example navigation">
          <NavItem title="Home" icon={<House />} active />
          <NavGroup label="Insights">
            <NavItem title="Analytics" subtitle="Traffic and conversions" icon={<ChartLine />} />
            <NavItem title="Notifications" icon={<Bell />} tag="3" />
          </NavGroup>
          <NavGroup label="Admin">
            <NavItem title="Users" icon={<Users />} tag="New" />
            <NavItem title="Settings" icon={<Settings />} />
          </NavGroup>
        </Nav>
      </GridItem>
      <GridItem>
        <Nav label="Example sub-items">
          <NavItem title="Reports" icon={<FileText />} tag="2">
            <NavItem title="Monthly" active />
            <NavItem title="Quarterly" />
            <NavItem title="Custom" />
          </NavItem>
          <NavItem title="Users" icon={<Users />}>
            <NavItem title="Members" />
            <NavItem title="Invitations" />
          </NavItem>
        </Nav>
      </GridItem>
    </Grid>
  )
}
