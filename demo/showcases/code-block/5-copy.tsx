import { CodeBlock } from '@odium-ui/react'

const log = `12:04:31  export started (1,204 rows)
12:04:33  export done in 2.1s`

export default function Copy() {
  return (
    <>
      <CodeBlock code="npm install @odium-ui/vue" title="Installer" copyLabel="Copier" copiedLabel="Copié" />
      <CodeBlock code={log} title="export.log" copy={false} />
    </>
  )
}
