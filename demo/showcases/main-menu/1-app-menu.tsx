import { useState } from 'react'
import { CodeBlock, DescriptionItem, DescriptionList, SwitchInput } from '@odium-ui/react'

const code = `<MainMenu
  retracted={retracted}
  onRetractedChange={setRetracted}
  attached={attached}
  header={<Brand title="Acme" logo="/favicon.svg" />}
  footer={<UserCard username="Ada Lovelace" />}
>
  <Nav>
    <NavItem title="Home" to="/" icon={<House />} />
  </Nav>
</MainMenu>
<Page>…</Page>`

export default function AppMenu() {
  const [attached, setAttached] = useState(false)

  return (
    <>
      <SwitchInput value={attached} onChange={setAttached} label="Attach the menu to the edge" />
      <DescriptionList inline divided>
        <DescriptionItem label="Floating">The default: a gap around it, all corners rounded.</DescriptionItem>
        <DescriptionItem label="Attached">Full height against the edge, square corners.</DescriptionItem>
        <DescriptionItem label="Retracted">
          A narrow rail: the logo, the nav icons (titles as tooltips, tags as dots) and the avatar.
        </DescriptionItem>
        <DescriptionItem label="Below tablet">
          An off-canvas drawer, always expanded, opened by the page header's menu button; Escape, a click outside or a
          followed link closes it.
        </DescriptionItem>
      </DescriptionList>
      <CodeBlock code={code} title="App.tsx" language="tsx" />
    </>
  )
}
