import { Palette, ShieldAlert, Sparkles, Terminal, UserPlus } from 'lucide-react'
import { ActionCard, Grid, GridItem } from '@odium-ui/react'

export default function Tones() {
  return (
    <Grid cols={3}>
      <GridItem>
        <ActionCard title="Explore templates" description="Main" icon={<Sparkles />} main />
      </GridItem>
      <GridItem>
        <ActionCard title="Invite your team" description="Success" icon={<UserPlus />} success />
      </GridItem>
      <GridItem>
        <ActionCard title="Customize the theme" description="Warn" icon={<Palette />} warn />
      </GridItem>
      <GridItem>
        <ActionCard title="Review alerts" description="Danger" icon={<ShieldAlert />} danger />
      </GridItem>
      <GridItem>
        <ActionCard title="Open the console" description="Invert" icon={<Terminal />} invert />
      </GridItem>
    </Grid>
  )
}
