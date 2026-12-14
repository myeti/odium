// CommandPalette's search: filtering, ranking and grouping of the commands,
// keyboard navigation over them and the hotkey. Pure functions, shared by
// both implementations.
import { fold } from './fold'

// The searchable part of a command.
export type CommandEntry = {
  label: string
  group?: string
  description?: string
  keywords?: readonly string[]
  disabled?: boolean
}

export type CommandSection<T> = { group?: string; items: T[] }

const isWordChar = (char: string | undefined) => !!char && /[\p{L}\p{N}]/u.test(char)

// `text` contains `query` at the start of a word.
function startsWord(text: string, query: string) {
  for (let i = text.indexOf(query); i !== -1; i = text.indexOf(query, i + 1)) {
    if (!isWordChar(text[i - 1])) return true
  }
  return false
}

// 0: the label starts with the query; 1: a label word does; 2: the label
// contains it; 3: only the other fields match.
function rank(label: string, query: string) {
  if (label.startsWith(query)) return 0
  if (startsWord(label, query)) return 1
  if (label.includes(query)) return 2
  return 3
}

// Commands matching the query (case- and accent-insensitive): every word of
// the query must be found in the label, the group, a keyword or the
// description. Best matches first, ties in their original order; an empty
// query keeps them all, in order.
export function filterCommands<T extends CommandEntry>(items: readonly T[], query: string, limit?: number): T[] {
  const cap = limit === undefined ? undefined : Math.max(0, limit)
  const q = fold(query).trim().replace(/\s+/g, ' ')
  if (!q) return items.slice(0, cap)
  const words = q.split(' ')
  return items
    .map((item, index) => {
      const label = fold(item.label)
      const others = [item.group, item.description, ...(item.keywords ?? [])].filter(
        (field): field is string => !!field,
      )
      const fields = [label, ...others.map((field) => fold(field))]
      const match = words.every((word) => fields.some((field) => field.includes(word)))
      return { item, index, score: match ? rank(label, q) : -1 }
    })
    .filter((entry) => entry.score >= 0)
    .sort((a, b) => a.score - b.score || a.index - b.index)
    .slice(0, cap)
    .map((entry) => entry.item)
}

// Commands gathered by group, groups in the order of their first item (so
// ranked results list the group of the best match first). Ungrouped
// commands form a section without a group.
export function groupCommands<T extends { group?: string }>(items: readonly T[]): CommandSection<T>[] {
  const sections = new Map<string | undefined, CommandSection<T>>()
  for (const item of items) {
    const group = item.group || undefined
    let section = sections.get(group)
    if (!section) sections.set(group, (section = { group, items: [] }))
    section.items.push(item)
  }
  return [...sections.values()]
}

// Sections for a query, and their commands in display order (the order the
// arrow keys follow).
export function searchCommands<T extends CommandEntry>(items: readonly T[], query: string, limit?: number) {
  const sections = groupCommands(filterCommands(items, query, limit))
  return { sections, results: sections.flatMap((section) => section.items) }
}

// Index of the next enabled command after `from` (before it with a negative
// `step`), wrapping around; -1 when there's none. From -1, ArrowDown starts at
// the first command and ArrowUp at the last.
export function nextEnabled(items: readonly { disabled?: boolean }[], from: number, step: 1 | -1 = 1) {
  const count = items.length
  const start = from < 0 || from >= count ? (step > 0 ? -1 : count) : from
  for (let k = 1; k <= count; k++) {
    const i = (((start + step * k) % count) + count) % count
    if (!items[i].disabled) return i
  }
  return -1
}

const modifiers = new Map<string, string>([
  ['⌘', 'Meta'],
  ['cmd', 'Meta'],
  ['command', 'Meta'],
  ['meta', 'Meta'],
  ['⌃', 'Control'],
  ['ctrl', 'Control'],
  ['control', 'Control'],
  ['⌥', 'Alt'],
  ['alt', 'Alt'],
  ['option', 'Alt'],
  ['⇧', 'Shift'],
  ['shift', 'Shift'],
])

const modifierNames = new Set(modifiers.values())

const keys = new Map<string, string>([
  ['↵', 'Enter'],
  ['⏎', 'Enter'],
  ['enter', 'Enter'],
  ['return', 'Enter'],
  ['⌫', 'Backspace'],
  ['⌦', 'Delete'],
  ['esc', 'Escape'],
  ['⎋', 'Escape'],
  ['⇥', 'Tab'],
  ['↑', 'ArrowUp'],
  ['↓', 'ArrowDown'],
  ['←', 'ArrowLeft'],
  ['→', 'ArrowRight'],
  ['space', 'Space'],
  ['+', 'Plus'],
])

// `aria-keyshortcuts` value of a displayed shortcut (['⌘', 'S'] → "Meta+S").
// Only for a key combination (modifiers then a key): a sequence such as
// ['G', 'D'] can't be expressed, it gets none.
export function keyShortcuts(shortcut: readonly string[] | undefined) {
  if (!shortcut?.length) return undefined
  const names = shortcut.map((key) => {
    const trimmed = key.trim()
    const k = trimmed.toLowerCase()
    return (
      modifiers.get(trimmed) ??
      modifiers.get(k) ??
      keys.get(trimmed) ??
      keys.get(k) ??
      (trimmed.length === 1 ? trimmed.toUpperCase() : trimmed)
    )
  })
  if (names.slice(0, -1).some((name) => !modifierNames.has(name)) || modifierNames.has(names.at(-1)!)) return undefined
  return names.join('+')
}

// macOS and iOS use ⌘ where other platforms use Ctrl.
export function isApplePlatform() {
  if (typeof navigator === 'undefined') return false
  const nav = navigator as Navigator & { userAgentData?: { platform?: string } }
  return /mac|iphone|ipad|ipod/i.test(nav.userAgentData?.platform || nav.platform || '')
}

// ⌘ + `key` on Apple platforms, Ctrl + `key` elsewhere (no other modifier).
export function isHotkey(event: KeyboardEvent, key: string) {
  const apple = isApplePlatform()
  return (
    (apple ? event.metaKey && !event.ctrlKey : event.ctrlKey && !event.metaKey) &&
    !event.altKey &&
    !event.shiftKey &&
    event.key.toLowerCase() === key.toLowerCase()
  )
}
