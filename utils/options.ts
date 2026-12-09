// Choices for SelectInput, Checkboxes, Radioboxes and Suggestions: a plain value
// (used as its own label) or an object.
export type Option<V = string> = V | OptionObject<V>
export type OptionObject<V = string> = { label: string; value: V; hint?: string; disabled?: boolean }

export function normalizeOptions<V>(options: readonly Option<V>[]): OptionObject<V>[] {
  return options.map((option) =>
    typeof option === 'object' && option !== null && 'value' in option
      ? option
      : { label: String(option), value: option as V },
  )
}

// Options whose label contains the query (case-insensitive), minus `exclude`d
// values. Empty when the only match is the query itself.
export function filterOptions<V>(
  options: readonly OptionObject<V>[],
  query: string,
  { limit = 8, exclude = [] }: { limit?: number; exclude?: readonly V[] } = {},
): OptionObject<V>[] {
  const q = query.trim().toLocaleLowerCase()
  const matches = options
    .filter((o) => !exclude.includes(o.value) && o.label.toLocaleLowerCase().includes(q))
    .slice(0, limit)
  return matches.length === 1 && matches[0].label.toLocaleLowerCase() === q ? [] : matches
}
