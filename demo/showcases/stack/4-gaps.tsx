import { Badge, DescriptionItem, DescriptionList } from '@odium-ui/react'

const gaps = [
  { name: 'Small', modifier: 'small', column: 'space-s', row: 'space-xs' },
  { name: 'Default', modifier: '', column: 'space-m', row: 'space-s' },
  { name: 'Large', modifier: 'large', column: 'space-l', row: 'space-m' },
]

export default function Gaps() {
  return (
    <DescriptionList inline divided>
      {gaps.map((gap) => (
        <DescriptionItem key={gap.name} label={gap.name}>
          <div className="stack row large">
            <div className={`stack ${gap.modifier}`}>
              <Badge label={`Column: ${gap.column}`} />
              <Badge label={`Column: ${gap.column}`} />
            </div>
            <div className={`stack row ${gap.modifier}`}>
              <Badge main label={`Row: ${gap.row}`} />
              <Badge main label={`Row: ${gap.row}`} />
            </div>
          </div>
        </DescriptionItem>
      ))}
    </DescriptionList>
  )
}
