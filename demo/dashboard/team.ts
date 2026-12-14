// The team chat's data: channels and direct messages, with their history.
// "You" are the demo's user, Magalon; the Assistant is a bot that answers.

export type Member = { name: string; status?: 'online' | 'away' | 'busy' | 'offline' }

export type Post = {
  id: number
  author: string
  text: string
  time: string
  // A day starts before this message.
  day?: string
}

export type Conversation = {
  id: string
  kind: 'channel' | 'direct'
  name: string
  topic: string
  unread: number
  // Direct messages: the other person.
  member?: Member
  bot?: boolean
  posts: Post[]
}

export const me = 'Magalon'

let id = 0
const post = (author: string, time: string, text: string, day?: string): Post => ({ id: ++id, author, time, text, day })

export const conversations: Conversation[] = [
  {
    id: 'general',
    kind: 'channel',
    name: 'general',
    topic: 'Company-wide news and announcements',
    unread: 0,
    posts: [
      post('Grace Hopper', '09:02', 'Good morning! The all-hands is moved to Thursday, 4 pm.', 'Yesterday'),
      post('Alan Turing', '09:10', 'Thanks Grace. Will it be recorded?'),
      post('Grace Hopper', '09:11', 'Yes, the link will be in the calendar invite.'),
      post(me, '10:30', 'The Q4 dashboard is live for everyone 🎉', 'Today'),
      post('Ada Lovelace', '10:32', 'Great work! The new charts look sharp.'),
      post('Ada Lovelace', '10:32', 'Can we get the revenue by channel in the weekly email too?'),
      post(me, '10:35', 'On it — I’ll add it to Friday’s edition.'),
    ],
  },
  {
    id: 'product',
    kind: 'channel',
    name: 'product',
    topic: 'Roadmap, specs and releases',
    unread: 3,
    posts: [
      post('Ada Lovelace', '14:20', 'Draft roadmap for Q1 is in the shared folder.', 'Today'),
      post('Ada Lovelace', '14:21', 'Three themes: charts, form validation, theming.'),
      post('Edsger Dijkstra', '14:40', 'I’d move theming first: two customers asked for dark mode this week.'),
      post('Barbara Liskov', '14:52', 'Agreed. The tokens are ready, it’s mostly documentation.'),
    ],
  },
  {
    id: 'design',
    kind: 'channel',
    name: 'design',
    topic: 'Reviews, components and the styleguide',
    unread: 0,
    posts: [
      post('Hedy Lamarr', '11:05', 'New chat components are in the styleguide: bubbles and a feed layout.', 'Today'),
      post('Hedy Lamarr', '11:06', 'Feedback welcome before Friday!'),
    ],
  },
  {
    id: 'support',
    kind: 'channel',
    name: 'support',
    topic: 'Customer issues and escalations',
    unread: 1,
    posts: [
      post('Alan Turing', '15:48', 'Globex reports slow exports since this morning. Looking into it.', 'Today'),
      post(
        'Alan Turing',
        '16:10',
        'Found it: a missing index on the orders table. Fix deployed, exports are back to normal.',
      ),
    ],
  },
  {
    id: 'assistant',
    kind: 'direct',
    name: 'Assistant',
    topic: 'Answers from your dashboard’s data',
    unread: 0,
    bot: true,
    member: { name: 'Assistant', status: 'online' },
    posts: [post('Assistant', '08:00', 'Hi Magalon! Ask me about revenue, customers, churn or traffic.', 'Today')],
  },
  {
    id: 'ada',
    kind: 'direct',
    name: 'Ada Lovelace',
    topic: 'Product lead',
    unread: 2,
    member: { name: 'Ada Lovelace', status: 'online' },
    posts: [
      post('Ada Lovelace', '13:02', 'Do you have five minutes for the roadmap?', 'Today'),
      post('Ada Lovelace', '13:03', 'Mostly about the chart work estimates.'),
    ],
  },
  {
    id: 'grace',
    kind: 'direct',
    name: 'Grace Hopper',
    topic: 'Engineering manager',
    unread: 0,
    member: { name: 'Grace Hopper', status: 'busy' },
    posts: [
      post(me, '17:40', 'Deploy is green, I’m signing off.', 'Yesterday'),
      post('Grace Hopper', '17:42', 'Perfect, thanks! Have a good evening.'),
    ],
  },
  {
    id: 'alan',
    kind: 'direct',
    name: 'Alan Turing',
    topic: 'Support engineer',
    unread: 0,
    member: { name: 'Alan Turing', status: 'away' },
    posts: [],
  },
]

// A run: the same author, posted shortly after — shown without the name.
export const continues = (posts: Post[], index: number) =>
  index > 0 && !posts[index].day && posts[index - 1].author === posts[index].author
