// The demo's "assistant": canned answers from the dashboard's data, picked by
// keyword. No model behind it — enough to show a conversation.

export type Reply = {
  text: string
  // A list shown under the text.
  points?: string[]
  // Follow-up questions, offered as buttons.
  follow?: string[]
}

export const suggestions = [
  'How did revenue do this month?',
  'Who churned in November?',
  'Where does traffic come from?',
]

const replies: { keys: string[]; reply: Reply }[] = [
  {
    keys: ['revenue', 'sales', 'money'],
    reply: {
      text: 'Revenue is €184,210 this month, up 12.4% on last month. Online grew the most; Partners held steady.',
      points: ['Online: €98,400 (+18%)', 'Retail: €61,200 (+6%)', 'Partners: €24,610 (+1%)'],
      follow: ['Compare with last year', 'Who churned in November?'],
    },
  },
  {
    keys: ['churn', 'lost', 'cancel'],
    reply: {
      text: 'Two Enterprise customers churned in November, €1,836 of monthly revenue in all. Both were on Globex.',
      points: ['Alan Turing — €954 MRR, since Jun 12', 'Dennis Ritchie — €882 MRR, since Jun 9'],
      follow: ['How did revenue do this month?'],
    },
  },
  {
    keys: ['traffic', 'visit', 'session', 'source'],
    reply: {
      text: 'Sessions are up 8% this month. Search brings most visitors, direct traffic converts best.',
      points: ['Search: 42%', 'Direct: 27%', 'Referral: 18%', 'Social: 13%'],
      follow: ['How did revenue do this month?'],
    },
  },
  {
    keys: ['year', 'compare'],
    reply: {
      text: 'Compared with December last year, revenue is up 31%, and the number of active customers up 24%.',
    },
  },
]

export function answer(question: string): Reply {
  const text = question.toLowerCase()
  return (
    replies.find((r) => r.keys.some((key) => text.includes(key)))?.reply ?? {
      text: 'I only know the demo’s data: ask me about revenue, customers, churn or traffic.',
      follow: ['How did revenue do this month?', 'Where does traffic come from?'],
    }
  )
}
