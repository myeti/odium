import { existsSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

export const root = fileURLToPath(new URL('..', import.meta.url))

// Library entries for `<dir>/index.ts` and every `<dir>/<component>/index.ts`.
// Folders starting with `_` are internal and not exposed as entries.
export function entries(dir: string): Record<string, string> {
  const base = resolve(root, dir)
  const result: Record<string, string> = { index: resolve(base, 'index.ts') }

  for (const entry of readdirSync(base, { withFileTypes: true })) {
    const index = resolve(base, entry.name, 'index.ts')
    if (entry.isDirectory() && !entry.name.startsWith('_') && existsSync(index)) {
      result[`${entry.name}/index`] = index
    }
  }

  return result
}
