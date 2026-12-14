import { List, ListItem } from '@odium-ui/react'

export default function Basic() {
  return (
    <List>
      <ListItem title="Two-factor authentication" subtitle="Enabled on all accounts" />
      <ListItem title="Single sign-on" subtitle="Okta, Google Workspace" />
      <ListItem title="Audit log retention" meta="365 days" />
    </List>
  )
}
