import { ChevronDown, ChevronUp, Download, Ellipsis } from 'lucide-react'
import { Button, Dropdown, DropdownItem, DropdownLabel } from '@odium-ui/react'

export default function CustomTrigger() {
  return (
    <div className="stack row">
      <Dropdown
        align="end"
        menuLabel="Row actions"
        trigger={(props) => <Button {...props} soft aria-label="More actions" iconLeft={<Ellipsis />} />}
      >
        <DropdownLabel>Export</DropdownLabel>
        <DropdownItem icon={<Download />}>CSV</DropdownItem>
        <DropdownItem icon={<Download />}>Excel</DropdownItem>
        <DropdownItem icon={<Download />}>PDF</DropdownItem>
      </Dropdown>

      <Dropdown
        trigger={(props, open) => (
          <Button {...props} main plain iconRight={open ? <ChevronUp /> : <ChevronDown />}>
            New
          </Button>
        )}
      >
        <DropdownItem>Dashboard</DropdownItem>
        <DropdownItem>Report</DropdownItem>
        <DropdownItem>Alert</DropdownItem>
      </Dropdown>
    </div>
  )
}
