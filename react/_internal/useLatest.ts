import { useInsertionEffect, useRef } from 'react'

// The latest value in a stable ref, for callbacks that must keep their
// identity (contexts, registered bindings, listeners) yet see the current
// props. Updated after rendering — refs can't be written during render —
// before any effect or event handler reads it.
export function useLatest<T>(value: T) {
  const ref = useRef(value)
  useInsertionEffect(() => {
    ref.current = value
  })
  return ref
}
