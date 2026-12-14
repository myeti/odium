// Choices for SelectInput, Checkboxes, Radioboxes and Suggestions: a plain value
// (used as its own label) or an object.
import { fold } from './fold'

export type Option<V = string> = V | OptionObject<V>
export type OptionObject<V = string> = { label: string; value: V; hint?: string; disabled?: boolean }

export function normalizeOptions<V>(options: readonly Option<V>[]): OptionObject<V>[] {
  return options.map((option) =>
    typeof option === 'object' && option !== null && 'value' in option && 'label' in option
      ? option
      : { label: String(option), value: option as V },
  )
}

// Options whose label contains the query (case- and accent-insensitive), minus
// `exclude`d values. Empty when the only match is the query itself.
export function filterOptions<V>(
  options: readonly OptionObject<V>[],
  query: string,
  { limit = 8, exclude = [] }: { limit?: number; exclude?: readonly V[] } = {},
): OptionObject<V>[] {
  const cap = Math.max(0, limit)
  if (cap === 0) return []
  const q = fold(query).trim()
  const excluded = new Set(exclude)
  const all = options.filter((o) => !excluded.has(o.value) && fold(o.label).includes(q))
  if (all.length === 1 && fold(all[0].label) === q) return []
  return all.slice(0, cap)
}
