import { createContext } from 'react'

// Provided by <Dropdown> to its items: an activated item closes the menu and
// returns the focus to the trigger.
export const DropdownContext = createContext<{ close: (returnFocus?: boolean) => void } | null>(null)
