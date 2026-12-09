import { createContext, useContext } from 'react'

// Provided by an `exclusive` DisclosureGroup: the shared <details name>.
export const DisclosureGroupContext = createContext<string | undefined>(undefined)

export const useDisclosureGroup = () => useContext(DisclosureGroupContext)
