import type { InjectionKey, Ref } from 'vue'

// Registered by a text control (StringInput, NumberInput, TagsInput…) so a
// sibling <Suggestions> can read its query and write a picked value.
export type ControlBinding = {
  query: Readonly<Ref<string>>
  pick: (value: string) => void
  exclude?: Readonly<Ref<readonly string[]>>
  // Element the popup is anchored to, and the element owning the focus.
  anchor: () => HTMLElement | null
  input: () => HTMLElement | null
}

// Registered by <Suggestions>; turns the control's input into a combobox.
export type SuggestionsBinding = {
  listId: string
  open: Readonly<Ref<boolean>>
  activeId: Readonly<Ref<string | undefined>>
  onKeydown: (event: KeyboardEvent) => void
}

export type FieldContext = {
  id: Readonly<Ref<string>>
  labelId: Readonly<Ref<string | undefined>>
  hintId: Readonly<Ref<string | undefined>>
  errorId: string
  // Explicit `error` prop of the Field.
  error: Readonly<Ref<string | undefined>>
  // Validation message pushed by the control once touched.
  message: Ref<string | undefined>
  // False for group controls (Checkboxes…), whose label can't use `for`.
  labelFor: Ref<boolean>
  control: Ref<ControlBinding | null>
  suggestions: Ref<SuggestionsBinding | null>
}

export const fieldKey: InjectionKey<FieldContext> = Symbol('OdField')
