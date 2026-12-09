import type { InjectionKey } from 'vue'

// Provided by <Dropdown> to its items: an activated item closes the menu and
// returns the focus to the trigger.
export const dropdownKey: InjectionKey<{ close: (returnFocus?: boolean) => void }> = Symbol('OdDropdown')
