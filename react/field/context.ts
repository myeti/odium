import { createContext, useContext } from 'react'

type KeyEvent = { key: string; preventDefault(): void }

// Registered by a text control (StringInput, NumberInput, TagsInput…) so a
// sibling <Suggestions> can read its query and write a picked value.
export type ControlBinding = {
  query: string
  pick: (value: string) => void
  exclude?: readonly string[]
  // Element the popup is anchored to, and the element owning the focus.
  anchor: () => HTMLElement | null
  input: () => HTMLElement | null
}

// Registered by <Suggestions>; turns the control's input into a combobox.
export type SuggestionsBinding = {
  listId: string
  open: boolean
  activeId?: string
  onKeyDown: (event: KeyEvent) => void
}

export type FieldContextValue = {
  id: string
  labelId?: string
  hintId?: string
  errorId: string
  // Explicit `error` prop of the Field.
  error?: string
  // Validation message pushed by the control once touched.
  setMessage: (message: string | undefined) => void
  // False for group controls (Checkboxes…), whose label can't use `for`.
  setLabelFor: (labelFor: boolean) => void
  control: ControlBinding | null
  setControl: (control: ControlBinding | null) => void
  suggestions: SuggestionsBinding | null
  setSuggestions: (suggestions: SuggestionsBinding | null) => void
}

export const FieldContext = createContext<FieldContextValue | null>(null)

export const useField = () => useContext(FieldContext)
