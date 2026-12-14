import { House } from 'lucide-react'
import { Breadcrumb } from '@odium-ui/react'

export default function Labels() {
  return (
    <Breadcrumb
      label="Fil d'Ariane"
      moreLabel="Afficher tout le chemin"
      items={[
        { label: 'Accueil', to: '/', icon: <House /> },
        { label: 'Espaces', to: '/styleguide/navigation' },
        { label: 'Acme', to: '/styleguide/navigation' },
        { label: 'Projets', to: '/styleguide/navigation' },
        { label: 'Refonte du site' },
      ]}
    />
  )
}
