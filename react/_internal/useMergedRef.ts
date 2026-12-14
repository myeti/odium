import { useCallback, type Ref, type RefCallback } from 'react'

function assign<T>(ref: Ref<T> | undefined, node: T | null): (() => void) | void {
  if (!ref) return
  if (typeof ref === 'function') {
    const cleanup = ref(node)
    if (typeof cleanup === 'function') return cleanup
    return
  }
  ref.current = node
}

// Combines two React refs into a single stable callback ref, forwarding React
// 19 ref cleanup functions cleanly.
export function useMergedRef<T>(a: Ref<T> | undefined, b: Ref<T> | undefined): RefCallback<T> {
  return useCallback(
    (node: T | null) => {
      const cleanupA = assign(a, node)
      const cleanupB = assign(b, node)
      if (cleanupA || cleanupB) {
        return () => {
          cleanupA?.()
          cleanupB?.()
        }
      }
    },
    [a, b],
  )
}
