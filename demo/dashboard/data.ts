// Fake but plausible data for the dashboard pages. Deterministic, so the demo
// looks the same on every load.

export const euros = new Intl.NumberFormat('en', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 })
export const day = new Intl.DateTimeFormat('en', { day: 'numeric', month: 'short' })

export const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export const revenueByChannel = [
  { name: 'Online', values: [41, 44, 48, 46, 53, 58, 56, 52, 61, 65, 72, 84].map((v) => v * 1000) },
  { name: 'Retail', values: [28, 26, 29, 31, 30, 33, 34, 32, 31, 35, 38, 46].map((v) => v * 1000) },
  { name: 'Partners', values: [9, 11, 10, 12, 14, 13, 15, 14, 16, 18, 19, 22].map((v) => v * 1000) },
]

export const days = Array.from({ length: 30 }, (_, i) => `Nov ${i + 1}`)
const wave = (i: number, base: number, amp: number) =>
  Math.round(base + amp * Math.sin(i / 2.2) + (i % 7 === 5 || i % 7 === 6 ? -amp * 0.8 : 0) + i * 12)
export const sessions = [
  { name: 'This month', values: days.map((_, i) => wave(i, 8200, 1200)) },
  { name: 'Last month', values: days.map((_, i) => wave(i + 3, 7400, 1000) - 300) },
]

export const traffic = [
  { label: 'Organic search', value: 48210 },
  { label: 'Direct', value: 27640 },
  { label: 'Referral', value: 14980 },
  { label: 'Social', value: 9120 },
  { label: 'Email', value: 5430 },
]

export type OrderStatus = 'Paid' | 'Pending' | 'Refunded' | 'Failed'
export type Order = { id: number; customer: string; email: string; status: OrderStatus; date: string; amount: number }

const people = [
  'Ada Lovelace',
  'Alan Turing',
  'Grace Hopper',
  'Edsger Dijkstra',
  'Barbara Liskov',
  'Donald Knuth',
  'Margaret Hamilton',
  'Linus Torvalds',
  'Frances Allen',
  'Ken Thompson',
  'Radia Perlman',
  'John McCarthy',
  'Katherine Johnson',
  'Dennis Ritchie',
  'Hedy Lamarr',
  'Tim Berners-Lee',
  'Shafi Goldwasser',
  'Leslie Lamport',
  'Sophie Wilson',
  'Guido van Rossum',
  'Anita Borg',
  'Bjarne Stroustrup',
  'Joan Clarke',
  'Niklaus Wirth',
]
const email = (name: string) => `${name.toLowerCase().replace(/[^a-z]+/g, '.')}@example.com`
const statuses: OrderStatus[] = ['Paid', 'Paid', 'Paid', 'Pending', 'Paid', 'Refunded', 'Paid', 'Failed']

export const orders: Order[] = Array.from({ length: 8 }, (_, i) => ({
  id: 2088 - i,
  customer: people[(i * 5) % people.length],
  email: email(people[(i * 5) % people.length]),
  status: statuses[i % statuses.length],
  date: new Date(2026, 11, 9 - Math.floor(i / 2)).toISOString(),
  amount: ((i * 7919) % 2400) + 49,
}))

export type Plan = 'Starter' | 'Team' | 'Enterprise'
export type CustomerStatus = 'Active' | 'Trial' | 'Churned'
export type Customer = {
  id: number
  name: string
  email: string
  company: string
  plan: Plan
  status: CustomerStatus
  seats: number
  mrr: number
  since: string
}

const companies = [
  'Acme',
  'Globex',
  'Initech',
  'Umbrella',
  'Hooli',
  'Stark',
  'Wayne',
  'Wonka',
  'Tyrell',
  'Cyberdyne',
  'Soylent',
  'Aperture',
]
const plans: Plan[] = ['Starter', 'Team', 'Team', 'Enterprise']
const customerStatuses: CustomerStatus[] = ['Active', 'Active', 'Active', 'Trial', 'Active', 'Churned']

export const customers: Customer[] = people.map((name, i) => {
  const plan = plans[(i * 3) % plans.length]
  const seats = plan === 'Starter' ? 1 + (i % 3) : plan === 'Team' ? 5 + ((i * 7) % 20) : 40 + ((i * 13) % 160)
  return {
    id: i + 1,
    name,
    email: email(name),
    company: companies[i % companies.length],
    plan,
    status: customerStatuses[(i * 5) % customerStatuses.length],
    seats,
    mrr: seats * (plan === 'Starter' ? 9 : plan === 'Team' ? 12 : 18),
    since: new Date(2024 + (i % 3), (i * 5) % 12, 1 + ((i * 11) % 27)).toISOString(),
  }
})
