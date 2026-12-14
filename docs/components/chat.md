# Chat

A conversation: the window (`Chat`), its messages (`ChatMessage`) and the
bar to write one (`ChatComposer`). The window has a header, a log that
follows the newest message (unless the reader scrolled up to read older
ones), and the composer. Messages are bubbles — the others' on one side,
yours on the other — or, with `feed`, rows on the same side, each with its
author: a conversation between many, as in Slack or Teams. It sits in its place on the page — a fixed
`height`, a grid cell, or `fill` on a `screen` Page — or floats at the
corner of the screen (`pip`), opened by a `.chat-launcher` button. A day
between messages is a [Divider](./divider.md).

The components hold no conversation logic: the app keeps the messages,
sends them, and shows the answers (streamed or not).

## Usage

```vue
<Chat title="Assistant" subtitle="Online" height="28rem">
  <template #actions><Button small soft aria-label="Close" :icon-left="X" @click="open = false" /></template>
  <p class="divider">Today</p>
  <ChatMessage v-for="m in messages" :key="m.id" :author="m.author" :own="m.own" :time="m.time">
    {{ m.text }}
  </ChatMessage>
  <ChatMessage v-if="typing" author="Assistant" typing />
  <template #composer><ChatComposer @send="send" /></template>
</Chat>

<!-- Floating: a launcher, then the window -->
<Button
  v-if="!open"
  class="chat-launcher"
  main
  plain
  round
  aria-label="Open the chat"
  :icon-left="MessageCircle"
  @click="open = true"
/>
<Chat v-else pip title="Support">…</Chat>
```

```tsx
<Chat
  title="Assistant"
  height="28rem"
  actions={<Button small soft aria-label="Close" iconLeft={<X />} onClick={close} />}
  composer={<ChatComposer onSend={send} />}
>
  {messages.map((m) => (
    <ChatMessage key={m.id} author={m.author} own={m.own} time={m.time}>
      {m.text}
    </ChatMessage>
  ))}
</Chat>
```

```html
<section class="chat" aria-label="Assistant">
  <header class="chat_header">
    <div class="chat_heading">
      <h2 class="chat_title">Assistant</h2>
      <p class="chat_subtitle">Online</p>
    </div>
    <div class="chat_actions">…</div>
  </header>
  <div class="chat_messages" role="log" aria-label="Messages" tabindex="0">
    <div class="chat-message">
      <span class="chat-message_avatar" aria-hidden="true"><span class="avatar small">…</span></span>
      <div class="chat-message_content">
        <p class="chat-message_meta">
          <span class="chat-message_author">Ada</span><time class="chat-message_time">10:42</time>
        </p>
        <div class="chat-message_bubble">Hello!</div>
      </div>
    </div>
  </div>
  <div class="chat_composer">
    <form class="chat-composer">
      <textarea class="chat-composer_input" rows="1" aria-label="Message"></textarea>
      <button class="button main plain small chat-composer_send" type="submit" aria-label="Send">…</button>
    </form>
  </div>
</section>
```

## Elements

| Class                  | Description                                                                                                               |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `.chat`                | The window: header, log, composer; `.pip` floats it, `.fill` fills a column, `.feed` lays out a conversation between many |
| `.chat_header`         | Left slot, title and subtitle, actions                                                                                    |
| `.chat_messages`       | The log (`role="log"`): scrolls on its own, follows the newest message                                                    |
| `.chat_composer`       | Under the log: the ChatComposer                                                                                           |
| `.chat-message`        | A message: `.own` (yours, on the end side), `.continued`, `.error`                                                        |
| `.chat-message_avatar` | The author's Avatar (decorative: the name is in the meta)                                                                 |
| `.chat-message_meta`   | Author and time (`<time>`)                                                                                                |
| `.chat-message_bubble` | The content: text, paragraphs, lists, code, buttons                                                                       |
| `.chat-message_status` | Under the bubble: "Read", "Sending…", "Not sent"                                                                          |
| `.chat-message_typing` | Three dots, and a visually hidden "is typing" text                                                                        |
| `.chat-composer`       | The bar: tools, the growing text field, the send button                                                                   |
| `.chat-composer_input` | A `<textarea>`, one line growing up to a few                                                                              |
| `.chat-launcher`       | On a round Button: fixed at the corner, where a `pip` Chat opens                                                          |

## Props

**Chat**

| Vue prop    | React prop | Type                  | Description                                                                                                     |
| ----------- | ---------- | --------------------- | --------------------------------------------------------------------------------------------------------------- |
| `title`     | `title`    | `string`              | Required; also the window's accessible name                                                                     |
| `subtitle`  | `subtitle` | `string`              | A status, a description                                                                                         |
| `pip`       | `pip`      | `boolean`             | Floats at the inline-end bottom corner (full screen on phones)                                                  |
| `height`    | `height`   | `string` (CSS length) | Embedded: its height (default: its container's)                                                                 |
| `fill`      | `fill`     | `boolean`             | Takes the remaining height of a column (a `screen` Page)                                                        |
| `feed`      | `feed`     | `boolean`             | A conversation between many (Slack, Teams): rows on the start side, each with its author, yours too; no bubbles |
| `label`     | `label`    | `string`              | Accessible name of the log; default "Messages"                                                                  |
| `#left`     | `left`     | slot / `ReactNode`    | Before the title: an Avatar, an icon                                                                            |
| `#actions`  | `actions`  | slot / `ReactNode`    | Header buttons                                                                                                  |
| `#composer` | `composer` | slot / `ReactNode`    | Usually a ChatComposer                                                                                          |
| default     | `children` | slot / `ReactNode`    | The messages (and Dividers)                                                                                     |

**ChatMessage**

| Prop          | Type              | Description                                             |
| ------------- | ----------------- | ------------------------------------------------------- |
| `author`      | `string`          | Its name, and its avatar's initials                     |
| `avatar`      | `string \| false` | An image URL; `false` hides the avatar                  |
| `time`        | `string`          | Shown as is; `datetime` gives machines the exact time   |
| `own`         | `boolean`         | Yours: on the end side, tinted, without avatar          |
| `continued`   | `boolean`         | The next message of the same author: no name, no avatar |
| `status`      | `string`          | Under the bubble                                        |
| `error`       | `boolean`         | Not sent: a danger border and status                    |
| `typing`      | `boolean`         | The dots instead of the content                         |
| `typingLabel` | `string`          | Read instead of the dots; default "{author} is typing…" |

**ChatComposer**

| Vue prop      | React prop                            | Type               | Description                             |
| ------------- | ------------------------------------- | ------------------ | --------------------------------------- |
| `v-model`     | `value` / `defaultValue` / `onChange` | `string`           | The text being written                  |
| `@send`       | `onSend`                              | `(text)`           | The trimmed text; then the field clears |
| `placeholder` | `placeholder`                         | `string`           | Default "Write a message…"              |
| `label`       | `label`                               | `string`           | The field's accessible name ("Message") |
| `sendLabel`   | `sendLabel`                           | `string`           | The send button's name ("Send")         |
| `disabled`    | `disabled`                            | `boolean`          |                                         |
| `#tools`      | `tools`                               | slot / `ReactNode` | Buttons before the field                |

## Accessibility

The window is a region named by its title; the log is a `log` live region,
so new messages are announced politely, and it's focusable to scroll with
the keyboard. Enter sends, Shift+Enter adds a line (not while an input
method composes). Avatars are decorative — the author's name is in the
meta; the typing dots are hidden, a text says who is typing. The composer
gives the focus back to its field after sending.

## Custom properties

| Variable               | Default                          |
| ---------------------- | -------------------------------- |
| `--od-chat-height`     | `100%` (set by `height`)         |
| `--od-chat-pip-width`  | `24rem`                          |
| `--od-chat-pip-height` | `36rem`                          |
| `--od-chat-bubble-max` | `80%` — a bubble's maximum width |
