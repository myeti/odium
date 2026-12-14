import { DescriptionItem, DescriptionList, Tag } from '@odium-ui/react'

const styles = [
  { name: 'Default', props: {} },
  { name: 'Main', props: { main: true } },
  { name: 'Success', props: { success: true } },
  { name: 'Warn', props: { warn: true } },
  { name: 'Danger', props: { danger: true } },
  { name: 'Invert', props: { invert: true } },
]

export default function Styles() {
  return (
    <DescriptionList inline>
      {styles.map((style) => (
        <DescriptionItem key={style.name} label={style.name}>
          <div className="stack row">
            <Tag {...style.props}>Default</Tag>
            <Tag {...style.props} soft>
              Soft
            </Tag>
            <Tag {...style.props} plain>
              Plain
            </Tag>
          </div>
        </DescriptionItem>
      ))}
    </DescriptionList>
  )
}
