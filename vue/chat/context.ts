import type { InjectionKey, Ref } from 'vue'

// Shared by a Chat with its messages: how they're laid out.
export type ChatContext = {
  // A feed (Slack, Teams): every message on the start side, with its author.
  feed: Readonly<Ref<boolean>>
}

export const chatKey: InjectionKey<ChatContext> = Symbol('OdChat')
