import { ColumnChart } from '@odium-ui/react'

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const visits = [{ name: 'Visitors', values: [412, 388, null, 431, 502, 618, 0] }]

export default function MissingValues() {
  return <ColumnChart labels={days} series={visits} title="Store visitors per day" height="12rem" />
}
