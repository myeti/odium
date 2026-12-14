import { useState } from 'react'
import { Pencil, Trash2 } from 'lucide-react'
import { Button, List, ListItem } from '@odium-ui/react'

export default function Actions() {
  const [people, setPeople] = useState([
    { name: 'Ada Lovelace', role: 'Analyst', seen: '2 min ago' },
    { name: 'Alan Turing', role: 'Cryptographer', seen: '1 h ago' },
    { name: 'Grace Hopper', role: 'Admiral', seen: 'Yesterday' },
  ])

  const remove = (name: string) => setPeople(people.filter((p) => p.name !== name))

  return (
    <List divided>
      {people.map((p) => (
        <ListItem
          key={p.name}
          title={p.name}
          subtitle={p.role}
          avatar
          meta={p.seen}
          actions={
            <>
              <Button small soft aria-label={`Edit ${p.name}`} iconLeft={<Pencil />} />
              <Button
                small
                soft
                danger
                aria-label={`Remove ${p.name}`}
                iconLeft={<Trash2 />}
                onClick={() => remove(p.name)}
              />
            </>
          }
        />
      ))}
    </List>
  )
}
