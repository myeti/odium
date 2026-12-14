import { DescriptionItem, DescriptionList, Panel } from '@odium-ui/react'

export default function Basic() {
  return (
    <Panel title="Workspace" subtitle="Created in March 2024">
      <DescriptionList columns={3}>
        <DescriptionItem label="Owner" value="Ada Lovelace" />
        <DescriptionItem label="Members" value="12" />
        <DescriptionItem label="Plan" value="Pro" />
      </DescriptionList>
    </Panel>
  )
}
