// Fake mailbox for the Emails page: folders, labels and messages. The dates
// are relative to today, so the inbox always looks fresh.
import type { Component } from 'vue'
import {
  Archive,
  File as FileIcon,
  FileArchive,
  FileSpreadsheet,
  FileText,
  Image as ImageIcon,
  Inbox,
  Pencil,
  Send,
  ShieldAlert,
  Star,
  Trash2,
} from '@lucide/vue'

export type FolderId = 'inbox' | 'sent' | 'drafts' | 'archive' | 'spam' | 'trash'
// Starred isn't a place: it gathers the starred messages of every folder.
export type MailboxId = FolderId | 'starred'
export type LabelId = 'work' | 'personal' | 'finance' | 'travel'
export type Tone = 'main' | 'success' | 'warn' | 'danger' | 'invert'

export type Person = { name: string; email: string }
export type Attachment = { name: string; size: string; kind: 'pdf' | 'image' | 'sheet' | 'doc' | 'archive' }

export type Mail = {
  id: number
  folder: FolderId
  from: Person
  to: Person[]
  subject: string
  // Paragraphs.
  body: string[]
  // ISO date.
  date: string
  read: boolean
  starred: boolean
  labels: LabelId[]
  attachments: Attachment[]
}

export const me: Person = { name: 'Magalon', email: 'hello@odium.dev' }

export const mailboxes: { id: MailboxId; name: string; icon: Component }[] = [
  { id: 'inbox', name: 'Inbox', icon: Inbox },
  { id: 'starred', name: 'Starred', icon: Star },
  { id: 'sent', name: 'Sent', icon: Send },
  { id: 'drafts', name: 'Drafts', icon: Pencil },
  { id: 'archive', name: 'Archive', icon: Archive },
  { id: 'spam', name: 'Spam', icon: ShieldAlert },
  { id: 'trash', name: 'Trash', icon: Trash2 },
]

export const labels: { id: LabelId; name: string; tone: Tone }[] = [
  { id: 'work', name: 'Work', tone: 'main' },
  { id: 'personal', name: 'Personal', tone: 'success' },
  { id: 'finance', name: 'Finance', tone: 'warn' },
  { id: 'travel', name: 'Travel', tone: 'invert' },
]

export const attachmentIcons: Record<Attachment['kind'], Component> = {
  pdf: FileText,
  image: ImageIcon,
  sheet: FileSpreadsheet,
  doc: FileIcon,
  archive: FileArchive,
}

// `days` ago, at `time` (24-hour "HH:MM").
function ago(days: number, time: string): string {
  const [hours, minutes] = time.split(':').map(Number)
  const date = new Date()
  date.setDate(date.getDate() - days)
  date.setHours(hours, minutes, 0, 0)
  return date.toISOString()
}

const person = (name: string, domain: string): Person => ({
  name,
  email: `${name.split(' ')[0].toLowerCase()}@${domain}`,
})

const ada = person('Ada Lovelace', 'analytical.io')
const grace = person('Grace Hopper', 'cobol.dev')
const alan = person('Alan Turing', 'bletchley.org')
const margaret = person('Margaret Hamilton', 'apollo.space')
const linus = person('Linus Torvalds', 'kernel.org')
const radia = person('Radia Perlman', 'spanning.net')
const barbara = person('Barbara Liskov', 'clu.dev')
const katherine = person('Katherine Johnson', 'orbit.travel')
const hedy = person('Hedy Lamarr', 'frequency.studio')
const donald = person('Donald Knuth', 'taocp.org')
const billing: Person = { name: 'Acme Billing', email: 'billing@acme.com' }
const prize: Person = { name: 'Prize Department', email: 'winner@luckydraw.biz' }

let id = 0
const mail = (
  fields: Omit<Mail, 'id' | 'to' | 'read' | 'starred' | 'labels' | 'attachments'> & Partial<Mail>,
): Mail => ({
  id: ++id,
  to: [me],
  read: true,
  starred: false,
  labels: [],
  attachments: [],
  ...fields,
})

export const mails: Mail[] = [
  mail({
    folder: 'inbox',
    from: ada,
    subject: 'Q4 roadmap review on Thursday',
    date: ago(0, '09:41'),
    read: false,
    starred: true,
    labels: ['work'],
    attachments: [
      { name: 'Roadmap-Q4.pdf', size: '2.4 MB', kind: 'pdf' },
      { name: 'Estimates.xlsx', size: '86 KB', kind: 'sheet' },
    ],
    body: [
      'Hi,',
      'Ahead of Thursday’s review, here is the draft roadmap for Q4. I grouped the work in three themes: the chart components, the form validation, and the theming of the dashboard.',
      'Could you look at the estimates and flag anything that looks off? The chart work in particular depends on the new tokens landing first.',
      'Thanks,\nAda',
    ],
  }),
  mail({
    folder: 'inbox',
    from: grace,
    subject: 'Found the bug in the release pipeline',
    date: ago(0, '08:12'),
    read: false,
    labels: ['work'],
    body: [
      'Good news: I found why the nightly builds kept failing. The cache key didn’t include the lockfile, so an old dependency was restored on every run.',
      'The fix is a one-liner and it’s already merged. Builds are green again, and about 40% faster as a bonus.',
      'I also wrote down what happened in the incident log, in case it bites someone else.',
      '— Grace',
    ],
  }),
  mail({
    folder: 'inbox',
    from: billing,
    subject: 'Your invoice for December is available',
    date: ago(1, '17:05'),
    read: false,
    labels: ['finance'],
    attachments: [{ name: 'Invoice-2026-12.pdf', size: '142 KB', kind: 'pdf' }],
    body: [
      'Hello Magalon,',
      'Your invoice for December is ready: €1,240.00 for the Team plan, 24 seats, billed monthly.',
      'The payment will be taken from your card ending in 4242 on the 20th. No action is needed on your side.',
      'The Acme team',
    ],
  }),
  mail({
    folder: 'inbox',
    from: margaret,
    subject: 'Design review notes',
    date: ago(1, '11:30'),
    starred: true,
    labels: ['work'],
    attachments: [
      { name: 'Review-board.png', size: '1.1 MB', kind: 'image' },
      { name: 'Notes.docx', size: '48 KB', kind: 'doc' },
      { name: 'Exports.zip', size: '12.8 MB', kind: 'archive' },
    ],
    body: [
      'Hi all,',
      'Thanks for the review this morning. The main points: the panels feel calmer without the grid, the empty states need a clearer call to action, and the toasts should stack from the bottom on phones.',
      'I attached the board and the exports, so you can check the details in your own time.',
      'Margaret',
    ],
  }),
  mail({
    folder: 'inbox',
    from: katherine,
    subject: 'Your trip to Lisbon: booking confirmed',
    date: ago(2, '19:48'),
    labels: ['travel', 'personal'],
    attachments: [{ name: 'Boarding-pass.pdf', size: '310 KB', kind: 'pdf' }],
    body: [
      'Your booking is confirmed!',
      'Flight TP 441 leaves on Friday at 07:25 and lands in Lisbon at 09:10, local time. Check-in opens 24 hours before departure.',
      'Your hotel is a ten-minute walk from the river. Breakfast is included, and the room is ready from 2 PM.',
      'Have a nice trip.',
    ],
  }),
  mail({
    folder: 'inbox',
    from: linus,
    subject: 'Re: Patch for the keyboard navigation',
    date: ago(3, '22:17'),
    read: false,
    labels: ['work'],
    body: [
      'I looked at the patch. The arrow keys now follow the reading direction, which is what we want, but Home and End still jump in the wrong direction in right-to-left layouts.',
      'Fix that and I’ll merge it. Tests for both directions would be nice too.',
      'Linus',
    ],
  }),
  mail({
    folder: 'inbox',
    from: radia,
    subject: 'Coffee next week?',
    date: ago(4, '13:02'),
    labels: ['personal'],
    body: [
      'Hey! I’m in town from Tuesday to Thursday next week. Want to grab a coffee and catch up?',
      'I’d love to hear how the library is going. I’ve been telling everyone at work about it.',
      'Radia',
    ],
  }),
  mail({
    folder: 'inbox',
    from: barbara,
    subject: 'Feedback on the component API',
    date: ago(6, '10:24'),
    body: [
      'I read through the docs over the weekend. The API is consistent, which is the hardest part to get right: the same props mean the same thing everywhere.',
      'Two suggestions. The tone props could be documented in one place and linked from every component. And the controls would benefit from a shared page on validation.',
      'Happy to discuss it on a call.',
      'Barbara',
    ],
  }),
  mail({
    folder: 'inbox',
    from: hedy,
    subject: 'Illustrations for the landing page',
    date: ago(9, '16:40'),
    labels: ['work'],
    attachments: [{ name: 'Illustrations.zip', size: '24.6 MB', kind: 'archive' }],
    body: [
      'Here are the illustrations for the landing page, in both themes. Each one comes as an SVG and as a PNG at two sizes.',
      'Let me know if the colors need adjusting once they are on the page.',
      'Hedy',
    ],
  }),
  mail({
    folder: 'inbox',
    from: donald,
    subject: 'Typesetting the documentation',
    date: ago(12, '09:05'),
    body: [
      'A small note on the documentation: the tables would read better with tabular figures, and the line length of the paragraphs is a little long on wide screens.',
      'Otherwise, a pleasure to read.',
      'Don',
    ],
  }),
  mail({
    folder: 'sent',
    from: me,
    to: [ada],
    subject: 'Re: Sprint planning',
    date: ago(2, '10:15'),
    body: [
      'Hi Ada,',
      'Works for me. I’ll prepare the list of open issues so we can sort them during the meeting.',
      'Magalon',
    ],
  }),
  mail({
    folder: 'sent',
    from: me,
    to: [grace, alan],
    subject: 'Release notes for 0.5',
    date: ago(5, '15:32'),
    labels: ['work'],
    body: [
      'Hi both,',
      'Here is the draft of the release notes for 0.5. Could you check that nothing is missing on your side before I publish them?',
      'Thanks!',
    ],
  }),
  mail({
    folder: 'drafts',
    from: me,
    to: [alan],
    subject: 'Talk proposal for the conference',
    date: ago(1, '21:50'),
    body: [
      'Hi Alan,',
      'I’d like to propose a talk on building accessible dashboards: the patterns that work, and the ones that look good but fail with a keyboard.',
    ],
  }),
  mail({
    folder: 'archive',
    from: alan,
    subject: 'Puzzle of the week',
    date: ago(20, '18:00'),
    labels: ['personal'],
    body: [
      'This week’s puzzle: a machine reads a tape of symbols, one at a time, and can only remember which of five states it is in. Can it tell whether the tape holds as many a’s as b’s?',
      'Answer next week. No peeking.',
      'Alan',
    ],
  }),
  mail({
    folder: 'archive',
    from: billing,
    subject: 'Your invoice for November is available',
    date: ago(31, '17:02'),
    labels: ['finance'],
    attachments: [{ name: 'Invoice-2026-11.pdf', size: '139 KB', kind: 'pdf' }],
    body: [
      'Hello Magalon,',
      'Your invoice for November is ready: €1,180.00 for the Team plan, 23 seats.',
      'The Acme team',
    ],
  }),
  mail({
    folder: 'spam',
    from: prize,
    subject: 'Congratulations, you have won!!!',
    date: ago(1, '03:14'),
    read: false,
    body: [
      'Dear winner, you have been selected to receive a brand new phone. Click the link below and enter your card details to pay for the shipping.',
    ],
  }),
  mail({
    folder: 'trash',
    from: person('Ken Thompson', 'unix.dev'),
    subject: 'Old meeting notes',
    date: ago(15, '12:00'),
    body: ['The notes from last month’s meeting, in case you need them. Probably not.'],
  }),
]

// The list's time: the hour today, the weekday this week, the date before.
const hour = new Intl.DateTimeFormat('en', { hour: 'numeric', minute: '2-digit' })
const weekday = new Intl.DateTimeFormat('en', { weekday: 'short' })
const shortDate = new Intl.DateTimeFormat('en', { day: 'numeric', month: 'short' })
const fullDate = new Intl.DateTimeFormat('en', { dateStyle: 'full', timeStyle: 'short' })

export function listTime(iso: string): string {
  const date = new Date(iso)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const days = Math.floor((today.getTime() - date.getTime()) / 86_400_000) + 1
  if (date >= today) return hour.format(date)
  if (days < 7) return weekday.format(date)
  return shortDate.format(date)
}

export const longTime = (iso: string): string => fullDate.format(new Date(iso))

// The first lines of the body, without the greeting.
export function preview(mail: Mail): string {
  const text = mail.body.length > 1 && mail.body[0].length < 24 ? mail.body.slice(1) : mail.body
  return text.join(' ').replace(/\s+/g, ' ')
}

export const plural = (count: number, word: string): string => `${count} ${word}${count === 1 ? '' : 's'}`
