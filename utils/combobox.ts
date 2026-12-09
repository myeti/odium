// Combobox filtering and keyboard navigation, shared by both implementations.
// Options are referred to by their index in the full (normalized) list, so an
// option keeps its id and its active state while the list is filtered.
import { fold } from './fold'
import type { OptionObject } from './options'

// Indexes of the options whose label contains the query, ignoring case and
// accents. All of them for an empty query.
export function matchOptions<V>(options: readonly OptionObject<V>[], query: string): number[] {
  const q = fold(query.trim())
  return options.flatMap((option, i) => (!q || fold(option.label).includes(q) ? [i] : []))
}

// The next (`step` 1) or previous (-1) enabled option among the `visible`
// ones, wrapping around; from the first / last one when `active` isn't
// visible. -1 when every option is disabled.
export function moveActive<V>(
  options: readonly OptionObject<V>[],
  visible: readonly number[],
  active: number,
  step: 1 | -1,
): number {
  const count = visible.length
  let position = visible.indexOf(active)
  for (let k = 0; k < count; k++) {
    position = position === -1 ? (step === 1 ? 0 : count - 1) : (position + step + count) % count
    if (!options[visible[position]].disabled) return visible[position]
  }
  return -1
}
