import { Announcement } from '@odium-ui/react'

export default function Appearances() {
  return (
    <div className="stack small">
      <Announcement success title="Default">
        Border, icon and tint in the tone.
      </Announcement>
      <Announcement soft success title="Soft">
        Tinted background, no border.
      </Announcement>
      <Announcement plain success title="Plain">
        Solid background in the tone, contrasting text.
      </Announcement>
      <Announcement plain danger title="Plain danger">
        Your trial ends today.
      </Announcement>
    </div>
  )
}
