import { AvatarGroup } from '@odium-ui/react'

const team = [
  'Ada Lovelace',
  'Alan Turing',
  'Grace Hopper',
  'Edsger Dijkstra',
  'Barbara Liskov',
  'Donald Knuth',
  'Radia Perlman',
].map((name) => ({ name }))

export default function Group() {
  return (
    <div className="stack row large">
      <AvatarGroup items={team} max={4} label="Team" size="small" />
      <AvatarGroup items={team} label="Team" />
      <AvatarGroup items={team.slice(0, 3)} label="Reviewers" size="large" />
      <AvatarGroup items={team} max={3} label="Équipe" moreLabel="{count} de plus" />
    </div>
  )
}
