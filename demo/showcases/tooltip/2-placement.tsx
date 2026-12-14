import { Button, Tooltip } from '@odium-ui/react'

export default function Placement() {
  return (
    <>
      <div className="stack row">
        <Tooltip text="Above" placement="top">
          <Button soft>Top</Button>
        </Tooltip>
        <Tooltip text="Below" placement="bottom">
          <Button soft>Bottom</Button>
        </Tooltip>
        <Tooltip text="Before" placement="start">
          <Button soft>Start</Button>
        </Tooltip>
        <Tooltip text="After" placement="end">
          <Button soft>End</Button>
        </Tooltip>
      </div>
      <div className="stack row">
        <Tooltip text="Aligned to the start edge" align="start">
          <Button soft>Align start</Button>
        </Tooltip>
        <Tooltip text="Centered (default)">
          <Button soft>Align center</Button>
        </Tooltip>
        <Tooltip text="Aligned to the end edge" align="end">
          <Button soft>Align end</Button>
        </Tooltip>
      </div>
    </>
  )
}
