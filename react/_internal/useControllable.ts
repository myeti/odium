import { useState } from 'react'

// Controlled when `value` is defined, uncontrolled (from `defaultValue`) otherwise.
export function useControllable<T>(value: T | undefined, defaultValue: T, onChange?: (value: T) => void) {
  const [inner, setInner] = useState(defaultValue)
  const controlled = value !== undefined
  const current = controlled ? value : inner

  const set = (next: T) => {
    if (!controlled) setInner(next)
    onChange?.(next)
  }

  return [current, set] as const
}
