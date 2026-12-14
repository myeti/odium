import { Tag } from '@odium-ui/react'

const tags = ['Design', 'Vue', 'React', 'Accessibility', 'RTL', 'Dark theme', 'Charts', 'Forms']

export default function Row() {
  return (
    <div className="stack row">
      {tags.map((tag) => (
        <Tag key={tag} soft>
          {tag}
        </Tag>
      ))}
    </div>
  )
}
