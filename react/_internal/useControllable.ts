import { useCallback, useState } from 'react'
import { useLatest } from './useLatest'

// Controlled when `value` is defined, uncontrolled (from `defaultValue`) otherwise.
export function useControllable<T>(value: T | undefined, defaultValue: T, onChange?: (value: T) => void) {
  const [inner, setInner] = useState(defaultValue)
  const controlled = value !== undefined
  const current = controlled ? value : inner
  const state = useLatest({ controlled, current, onChange })

  const set = useCallback(
    (next: T) => {
      if (Object.is(next, state.current.current)) return
      if (!state.current.controlled) setInner(next)
      state.current.onChange?.(next)
    },
    [state],
  )

  return [current, set] as const
}
