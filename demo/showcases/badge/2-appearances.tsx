import { Badge, DescriptionItem, DescriptionList } from '@odium-ui/react'

const styles = [
  { name: 'Default', props: {} },
  { name: 'Main', props: { main: true } },
  { name: 'Success', props: { success: true } },
  { name: 'Warn', props: { warn: true } },
  { name: 'Danger', props: { danger: true } },
  { name: 'Invert', props: { invert: true } },
]

export default function Appearances() {
  return (
    <DescriptionList inline>
      {styles.map((style) => (
        <DescriptionItem key={style.name} label={style.name}>
          <div className="stack row">
            <Badge {...style.props} label="Default" />
            <Badge {...style.props} outline label="Outline" />
            <Badge {...style.props} plain label="Plain" />
          </div>
        </DescriptionItem>
      ))}
    </DescriptionList>
  )
}
