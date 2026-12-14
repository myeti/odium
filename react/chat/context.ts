import { createContext, useContext } from 'react'

// Shared by a Chat with its messages: how they're laid out.
export type ChatContextValue = {
  // A feed (Slack, Teams): every message on the start side, with its author.
  feed: boolean
}

export const ChatContext = createContext<ChatContextValue>({ feed: false })

export const useChat = () => useContext(ChatContext)
