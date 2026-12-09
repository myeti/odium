import type { ReactNode } from 'react'

// Renders an image URL as <img alt="">, or any node (e.g. an icon).
// Always decorative: the accessible name comes from the surrounding text.
export function Media({ src }: { src: ReactNode }) {
  return typeof src === 'string' ? <img src={src} alt="" /> : <>{src}</>
}
