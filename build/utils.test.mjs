// Unit tests for shared framework-agnostic helpers in utils/.
//
//   node --test build/utils.test.mjs

import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { registerHooks } from 'node:module'
import { test } from 'node:test'
import { fileURLToPath, pathToFileURL } from 'node:url'

// Resolve extensionless TypeScript imports inside utils/ for native Node TS execution.
registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier.startsWith('.') && !/\.[a-z]+$/i.test(specifier) && context.parentURL) {
      const candidate = new URL(`${specifier}.ts`, context.parentURL)
      if (existsSync(fileURLToPath(candidate))) {
        return nextResolve(pathToFileURL(fileURLToPath(candidate)).href, context)
      }
    }
    return nextResolve(specifier, context)
  },
})

const { chartColor, columnModel, lineModel, nearestIndex, niceScale, niceStep, pieModel, slicePath } =
  await import('../utils/charts.ts')
const { normalizeHex, normalizeSwatches, swatchKeyIndex } = await import('../utils/color-input.ts')
const { filterCommands, keyShortcuts, nextEnabled } = await import('../utils/command-palette.ts')
const { closeDialog, getDialogs, openDialog, subscribe: subscribeDialogs } = await import('../utils/dialogs.ts')
const { acceptsFile, formatSize } = await import('../utils/files.ts')
const { fold } = await import('../utils/fold.ts')
const { mainMenuDrawer } = await import('../utils/main-menu.ts')
const { clamp, percent } = await import('../utils/math.ts')
const { filterOptions, normalizeOptions } = await import('../utils/options.ts')
const { paginationItems } = await import('../utils/pagination.ts')
const { slugify } = await import('../utils/quick-menu.ts')
const { deltaText, sparkline, trendOf } = await import('../utils/stat-card.ts')
const { compareValues, sortRows, toggleKeys } = await import('../utils/table.ts')
const { getToasts, subscribe: subscribeToasts, toast } = await import('../utils/toast.ts')

test('charts: DonutChart 100% single slice winds inner ring counter-clockwise', () => {
  const { slices } = pieModel([{ value: 100 }], 0.3)
  assert.equal(slices.length, 1)
  // Outer ring sweeps clockwise (1), inner ring sweeps counter-clockwise (0).
  const sweeps = [...slices[0].d.matchAll(/A[\d.]+ [\d.]+ 0 1 ([01])/g)].map((m) => m[1])
  assert.deepEqual(sweeps, ['1', '1', '0', '0'])
})

test('charts: DonutChart 99% slice draws full ring arc instead of collapsing to a line', () => {
  const { slices } = pieModel([{ value: 99 }, { value: 1 }], 0.3)
  assert.match(slices[0].d, /^M.*A.*L.*A.*Z$/)
  assert.ok(slices[0].d.includes(' 1 1 ') && slices[0].d.includes(' 1 0 '))
})

test('charts: slicePath handles 98.5% slice without chord across hole', () => {
  const d = slicePath(0, 0.985 * 2 * Math.PI, 35, 50, 1.4, 1.2)
  // Must include both outer and inner arcs.
  assert.equal((d.match(/A/g) ?? []).length, 2)
})

test('charts: niceScale handles zero span, -0 drift, swapped bounds, and non-finite data', () => {
  assert.equal(niceStep(0, 5), 1)
  const flat = niceScale([10], { min: 10, max: 10 })
  assert.equal(flat.min, 10)
  assert.equal(flat.max, 10)
  assert.deepEqual(flat.ticks, [10])

  const symmetric = niceScale([-0.7, 0.7], { count: 14 })
  assert.ok(symmetric.ticks.includes(0))
  for (const t of symmetric.ticks) assert.equal(Object.is(t, -0), false)

  const swapped = niceScale([1, 5], { min: 10, max: 2 })
  assert.equal(swapped.min, 2)
  assert.equal(swapped.max, 10)
  assert.ok(swapped.ticks.length > 0)

  const noisy = niceScale([1, NaN, Infinity, 5])
  assert.ok(Number.isFinite(noisy.min) && Number.isFinite(noisy.max))
})

test('charts: stacked columnModel clamps to explicit bounds and lineModel handles narrow width', () => {
  const col = columnModel({
    labels: ['A'],
    series: [{ values: [60] }, { values: [60] }],
    stacked: true,
    min: 0,
    max: 100,
    size: { width: 200, height: 100, rem: 14 },
  })
  for (const mark of col.columns) {
    assert.ok(mark.top >= 0 && mark.bottom <= 100)
  }

  const line = lineModel({
    labels: ['A', 'B', 'C'],
    series: [{ values: [1, 2, 3, 9999] }],
    size: { width: 4, height: 100, rem: 14 },
  })
  assert.ok(line.xs[0] <= line.xs[1] && line.xs[1] <= line.xs[2])
  assert.ok(line.scale.max < 100)

  assert.equal(nearestIndex([], 10), -1)
  assert.equal(chartColor(-1), 'var(--od-color-chart-6)')
})

test('files: acceptsFile handles */* and blank rules; formatSize handles NaN and negatives', () => {
  const png = { name: 'a.png', type: 'image/png', size: 10, lastModified: 1 }
  assert.equal(acceptsFile(png, '*/*'), true)
  assert.equal(acceptsFile(png, '   ,  '), true)
  assert.equal(acceptsFile(png, 'image/*'), true)
  assert.equal(acceptsFile(png, '.pdf'), false)

  assert.doesNotThrow(() => formatSize(NaN, 'en'))
  assert.match(formatSize(1536, 'en'), /1\.5/)
  assert.match(formatSize(-2048, 'en'), /-2/)
})

test('fold & options: preserves ^ and `, folds accents in filterOptions', () => {
  assert.equal(fold('Éditer'), 'editer')
  assert.equal(fold('^'), '^')
  assert.equal(fold('`'), '`')

  const opts = normalizeOptions([{ label: 'Éditer', value: 'edit' }, { label: 'Effacer', value: 'del' }, 'plain'])
  assert.equal(filterOptions(opts, 'edit').length, 1)
  assert.deepEqual(filterOptions(opts, 'editer'), [])
  assert.deepEqual(filterOptions(opts, '', { limit: -1 }), [])

  // Object with `value` but no `label` is treated as a plain value.
  const custom = normalizeOptions([{ value: 42 }])
  assert.deepEqual(custom[0].value, { value: 42 })
})

test('command-palette: keyShortcuts blocks prototype keys and normalizes + and whitespace', () => {
  assert.equal(keyShortcuts(['⌘', 'S']), 'Meta+S')
  assert.equal(keyShortcuts(['⌘', ' s ']), 'Meta+S')
  assert.equal(keyShortcuts(['⌘', '+']), 'Meta+Plus')
  assert.equal(keyShortcuts(['⌘', 'constructor']), 'Meta+constructor')
  assert.equal(keyShortcuts(['⌘', 'toString']), 'Meta+toString')
  assert.equal(keyShortcuts(['G', 'D']), undefined)
  assert.deepEqual(filterCommands([{ label: 'Open' }], '', -2), [])
  assert.equal(nextEnabled([{ disabled: true }, { disabled: false }], -1, 1), 1)
})

test('pagination: handles NaN and fractional siblings/boundaries safely', () => {
  assert.deepEqual(paginationItems({ page: 1, pages: NaN }), [])
  assert.deepEqual(paginationItems({ page: NaN, pages: 5 }), [1, 2, 3, 4, 5])
  const items = paginationItems({ page: 10, pages: 20, siblings: 1.7, boundaries: 1.9 })
  for (const item of items) {
    if (typeof item === 'number') assert.equal(Number.isInteger(item), true)
  }
})

test('stat-card: trendOf and deltaText handle whitespace, punctuation, -0, NaN, and rounding', () => {
  assert.equal(trendOf('   '), undefined)
  assert.equal(trendOf('%'), undefined)
  assert.equal(trendOf(NaN), undefined)
  assert.equal(trendOf('-0%'), 'flat')
  assert.equal(trendOf('+0%'), 'flat')
  assert.equal(trendOf('0.0%'), 'flat')
  assert.equal(trendOf('-2.3%'), 'down')
  assert.equal(trendOf('+4.2%'), 'up')

  assert.equal(deltaText(0.04), '0%')
  assert.equal(deltaText(-0.04), '0%')
  assert.equal(deltaText(NaN), '')
  assert.equal(sparkline([1]), null)
})

test('table: invalid Date and Infinity sort safely; toggleKeys deduplicates', () => {
  const rows = [
    { id: 1, d: new Date('invalid'), n: Infinity },
    { id: 2, d: new Date('2025-01-01'), n: Infinity },
    { id: 3, d: new Date('2024-01-01'), n: 5 },
  ]
  const byDate = sortRows(rows, { key: 'd', direction: 'asc' })
  assert.deepEqual(
    byDate.map((r) => r.id),
    [3, 2, 1],
  )
  assert.equal(compareValues(Infinity, Infinity), 0)
  assert.deepEqual(toggleKeys([1], [1, 2, 2, 3], true), [1, 2, 3])
  assert.deepEqual(toggleKeys([1, 2, 3], [2], false), [1, 3])
})

test('color-input: normalizeHex, normalizeSwatches, and swatchKeyIndex guard count <= 0', () => {
  assert.equal(normalizeHex('#ABC'), '#aabbcc')
  assert.equal(normalizeHex('xyz'), null)
  assert.deepEqual(normalizeSwatches([{ value: '#fff', label: '   ' }]), [{ value: '#ffffff', label: '#ffffff' }])
  assert.equal(swatchKeyIndex('ArrowDown', {}, 0, 0), null)
  assert.equal(swatchKeyIndex('Home', {}, 0, 0), null)
  assert.equal(swatchKeyIndex('End', {}, 0, 3), 2)
})

test('math & quick-menu: percent guards max <= min and slugify strips combining marks', () => {
  assert.equal(clamp(5, 0, 3), 3)
  assert.equal(percent(5, 10, 5), 0)
  assert.equal(slugify('Événements & Stats'), 'evenements-stats')
})

test('toast: Infinity/NaN duration do not auto-dismiss; no dangling timers without host', async () => {
  const idInf = toast({ message: 'Stay', duration: Infinity })
  const idNan = toast({ message: 'Also stay', duration: NaN })
  await new Promise((r) => setTimeout(r, 20))
  assert.equal(getToasts().length, 2)
  toast.dismiss(idInf)
  toast.dismiss(idNan)
  assert.equal(getToasts().length, 0)

  // Throwing callback in toast.promise does not stick or cause unhandled rejection.
  let seen = []
  const unsub = subscribeToasts((list) => (seen = list))
  const id = toast.promise(Promise.resolve('ok'), {
    loading: 'Working',
    success: () => {
      throw new Error('boom')
    },
  })
  await new Promise((r) => setTimeout(r, 10))
  assert.equal(seen.find((t) => t.id === id)?.leaving, true)
  unsub()
  toast.dismiss()
})

test('dialogs: openDialog resolves false without host; closeDialog resolves even if listener throws', async () => {
  const warn = console.warn
  console.warn = () => {}
  try {
    const answer = await openDialog({ kind: 'confirm', title: 'No host' })
    assert.equal(answer, false)
    assert.equal(getDialogs().length, 0)
  } finally {
    console.warn = warn
  }

  let thrown = false
  const unsub = subscribeDialogs((list) => {
    if (list.length === 0) {
      thrown = true
      throw new Error('listener boom')
    }
  })
  const pending = openDialog({ kind: 'confirm', title: 'Test' })
  const id = getDialogs()[0].id
  assert.throws(() => closeDialog(id, true), /listener boom/)
  assert.equal(thrown, true)
  assert.equal(await pending, true)
  unsub()
})

test('main-menu: register and teardown reset state cleanly', () => {
  const unregister = mainMenuDrawer.register('menu-1')
  assert.deepEqual(mainMenuDrawer.get(), { id: 'menu-1', open: false })
  mainMenuDrawer.open(null)
  assert.equal(mainMenuDrawer.get().open, true)
  unregister()
  assert.deepEqual(mainMenuDrawer.get(), { id: null, open: false })
})
