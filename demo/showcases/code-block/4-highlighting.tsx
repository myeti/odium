import { CodeBlock } from '@odium-ui/react'
// The demo's tiny highlighter: HTML with .code-block_token spans.
import { highlight } from '../../highlight'

const code = `// Retry a failed export, three times at most.
import { exportReport } from './api'

export async function retry(id: string, retries = 3) {
  for (let i = 0; i < retries; i++) {
    if (await exportReport(id)) return true
  }
  return false
}`
const html = highlight(code)

export default function Highlighting() {
  return (
    <CodeBlock code={code} title="retry.ts" language="ts">
      {/* escaped by highlight() */}
      <span dangerouslySetInnerHTML={{ __html: html }} />
    </CodeBlock>
  )
}
