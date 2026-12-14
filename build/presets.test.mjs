import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import test from 'node:test'
import * as sass from 'sass'

const root = resolve(import.meta.dirname, '..')
const builtCss = readFileSync(resolve(root, 'packages/sass/dist/odium.css'), 'utf8')
const compile = (source) => sass.compileString(source, { loadPaths: [root] }).css

test('presets: precompiled stylesheet emits all 7 built-in [data-preset] rules and synth defaults', () => {
  assert.match(builtCss, /--od-color-brand:\s*#7c5cff/i)
  assert.match(builtCss, /--od-gradient-from:\s*#06b6d4/i)
  assert.match(builtCss, /--od-gradient-to:\s*#8b5cf6/i)
  for (const name of ['synth', 'ember', 'cobalt', 'aurora', 'flare', 'orchid', 'mono']) {
    assert.match(builtCss, new RegExp(`\\[data-preset=['"]?${name}['"]?\\]`), `missing preset ${name}`)
  }
})

test('presets: compile-time $preset and $presets: () configure :root without runtime rules', () => {
  const css = compile(`@use 'sass' with ($preset: ember, $presets: ());`)
  assert.match(css, /--od-color-brand:\s*#ea580c/i)
  assert.match(css, /--od-gradient-from:\s*#ea580c/i)
  assert.match(css, /--od-gradient-to:\s*#15803d/i)
  assert.doesNotMatch(css, /\[data-preset/)
})

test('presets: explicit $brand and $gradient override $preset', () => {
  const css = compile(
    `@use 'sass' with ($preset: ember, $brand: #123456, $gradient: (from: #111111, to: #222222), $presets: ());`,
  )
  assert.match(css, /--od-color-brand:\s*#123456/i)
  assert.match(css, /--od-gradient-from:\s*#111111/i)
  assert.match(css, /--od-gradient-to:\s*#222222/i)
})

test('presets: unknown $preset throws a descriptive Sass error', () => {
  assert.throws(() => compile(`@use 'sass' with ($preset: unknown);`), /unknown \$preset `unknown`/)
})
