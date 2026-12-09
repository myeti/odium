// Builds @odium-ui/sass: the SCSS sources (copied as they are), the compiled
// stylesheet and its declaration, plus the files every package ships.
import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { compile } from 'sass'

const root = fileURLToPath(new URL('..', import.meta.url))
const sass = resolve(root, 'packages/sass')

rmSync(resolve(sass, 'scss'), { recursive: true, force: true })
cpSync(resolve(root, 'sass'), resolve(sass, 'scss'), { recursive: true })

rmSync(resolve(sass, 'dist'), { recursive: true, force: true })
mkdirSync(resolve(sass, 'dist'))
const { css } = compile(resolve(root, 'sass/index.scss'), { style: 'compressed' })
writeFileSync(resolve(sass, 'dist/odium.css'), css)
// `import '@odium-ui/sass/css'` is a side-effect import: TypeScript wants a
// declaration for it.
writeFileSync(resolve(sass, 'dist/odium.d.ts'), '// Side-effect import: the stylesheet.\nexport {}\n')

for (const name of ['sass', 'vue', 'react']) {
  for (const file of ['LICENSE', 'CHANGELOG.md']) {
    cpSync(resolve(root, file), resolve(root, 'packages', name, file))
  }
}
