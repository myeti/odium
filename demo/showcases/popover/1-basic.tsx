import { Popover } from '@odium-ui/react'

export default function Basic() {
  return (
    <div className="stack row">
      <Popover label="About">
        <p className="text">Odium UI is a UI library for dashboards and back offices.</p>
      </Popover>
      <Popover label="Shortcuts" title="Keyboard shortcuts" subtitle="On every page">
        <p className="text">
          <code>⌘K</code> opens the command palette, <code>Escape</code> closes this popover.
        </p>
      </Popover>
    </div>
  )
}
