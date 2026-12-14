import { Button, DescriptionItem, DescriptionList } from '@odium-ui/react'

const styles = [
  { name: 'Default', props: {} },
  { name: 'Main', props: { main: true } },
  { name: 'Danger', props: { danger: true } },
  { name: 'Warn', props: { warn: true } },
  { name: 'Success', props: { success: true } },
  { name: 'Invert', props: { invert: true } },
]

export default function Styles() {
  return (
    <DescriptionList inline>
      {styles.map((style) => (
        <DescriptionItem key={style.name} label={style.name}>
          <div className="stack row">
            <Button {...style.props}>Default</Button>
            <Button {...style.props} soft>
              Soft
            </Button>
            <Button {...style.props} plain>
              Plain
            </Button>
          </div>
        </DescriptionItem>
      ))}
    </DescriptionList>
  )
}
