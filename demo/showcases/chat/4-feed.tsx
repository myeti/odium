import { Avatar, Chat, ChatComposer, ChatMessage } from '@odium-ui/react'

export default function Feed() {
  return (
    <Chat
      feed
      title="#product"
      subtitle="Roadmap, specs and releases"
      height="26rem"
      left={<Avatar name="product" square />}
      composer={<ChatComposer placeholder="Message #product" />}
    >
      <p className="divider">Today</p>
      <ChatMessage author="Ada Lovelace" time="14:20">
        Draft roadmap for Q1 is in the shared folder.
      </ChatMessage>
      <ChatMessage author="Ada Lovelace" continued>
        Three themes: charts, form validation, theming.
      </ChatMessage>
      <ChatMessage author="Edsger Dijkstra" time="14:40">
        I’d move theming first: two customers asked for dark mode this week.
      </ChatMessage>
      <ChatMessage author="Magalon" own time="14:45">
        Agreed — the tokens are ready, it’s mostly docs.
      </ChatMessage>
    </Chat>
  )
}
