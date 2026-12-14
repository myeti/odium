import { Pagination } from '@odium-ui/react'

export default function Labels() {
  return (
    <Pagination
      pages={12}
      label="Pagination des résultats"
      firstLabel="Première page"
      previousLabel="Page précédente"
      nextLabel="Page suivante"
      lastLabel="Dernière page"
      pageLabel={(n) => `Aller à la page ${n}`}
    />
  )
}
