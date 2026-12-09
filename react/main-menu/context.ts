import { createContext, useContext, type ElementType } from 'react'

export type MainMenuContextValue = { retracted: boolean; linkAs: ElementType; expand: () => void }

export const MainMenuContext = createContext<MainMenuContextValue>({ retracted: false, linkAs: 'a', expand: () => {} })

export const useMainMenu = () => useContext(MainMenuContext)
