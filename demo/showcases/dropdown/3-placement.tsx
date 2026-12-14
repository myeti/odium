import { Dropdown, DropdownItem } from '@odium-ui/react'

export default function Placement() {
  return (
    <div className="stack row">
      <Dropdown label="Above" placement="top">
        <DropdownItem>One</DropdownItem>
        <DropdownItem>Two</DropdownItem>
      </Dropdown>
      <Dropdown label="Centered" align="center">
        <DropdownItem>One</DropdownItem>
        <DropdownItem>Two</DropdownItem>
      </Dropdown>
      <Dropdown label="At the end" align="end">
        <DropdownItem>One</DropdownItem>
        <DropdownItem>Two</DropdownItem>
      </Dropdown>
      <Dropdown label="Beside" placement="end">
        <DropdownItem>One</DropdownItem>
        <DropdownItem>Two</DropdownItem>
      </Dropdown>
    </div>
  )
}
