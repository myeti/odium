import { Popover } from '@odium-ui/react'

export default function Placement() {
  return (
    <>
      <div className="stack row">
        <Popover label="Top" placement="top">
          <p className="text">Above the trigger.</p>
        </Popover>
        <Popover label="Bottom">
          <p className="text">Below the trigger (default).</p>
        </Popover>
        <Popover label="Start" placement="start">
          <p className="text">Before the trigger.</p>
        </Popover>
        <Popover label="End" placement="end">
          <p className="text">After the trigger.</p>
        </Popover>
      </div>
      <div className="stack row">
        <Popover label="Align start">
          <p className="text">Lined up with the trigger’s start edge (default).</p>
        </Popover>
        <Popover label="Align center" align="center">
          <p className="text">Centered on the trigger.</p>
        </Popover>
        <Popover label="Align end" align="end">
          <p className="text">Lined up with the trigger’s end edge.</p>
        </Popover>
      </div>
    </>
  )
}
