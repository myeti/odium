// Replaces the files of an <input type="file">, so forms submit them.
export function setFiles(input: HTMLInputElement, files: readonly File[]): void {
  const transfer = new DataTransfer()
  for (const file of files) transfer.items.add(file)
  input.files = transfer.files
}

const units = ['byte', 'kilobyte', 'megabyte', 'gigabyte'] as const
const sizeFormatters = new Map<string, Intl.NumberFormat>()

function sizeFormatter(unit: (typeof units)[number], locale?: string) {
  const key = `${locale ?? ''}:${unit}`
  let formatter = sizeFormatters.get(key)
  if (!formatter) {
    formatter = new Intl.NumberFormat(locale, {
      style: 'unit',
      unit,
      unitDisplay: 'short',
      maximumFractionDigits: 1,
    })
    sizeFormatters.set(key, formatter)
  }
  return formatter
}

// Localized file size: 1536 → "1.5 kB".
export function formatSize(bytes: number, locale?: string): string {
  const safe = Number.isFinite(bytes) ? bytes : 0
  const magnitude = Math.abs(safe)
  const exponent = Math.min(Math.floor(Math.log(Math.max(magnitude, 1)) / Math.log(1024)), units.length - 1)
  return sizeFormatter(units[exponent], locale).format(safe / 1024 ** exponent)
}

// Same rules as the native `accept` attribute: extensions (.pdf), MIME types
// (image/png) and wildcards (image/*, */*). Used to filter dropped files.
export function acceptsFile(file: File, accept?: string): boolean {
  if (!accept) return true
  const rules = accept
    .split(',')
    .map((raw) => raw.trim().toLowerCase())
    .filter(Boolean)
  if (!rules.length) return true
  const name = file.name.toLowerCase()
  const type = file.type.toLowerCase()
  return rules.some((rule) => {
    if (rule === '*/*') return true
    if (rule.startsWith('.')) return name.endsWith(rule)
    if (rule.endsWith('/*')) return type.startsWith(rule.slice(0, -1))
    return type === rule
  })
}

// Same file picked twice (File objects differ between selections).
export function sameFile(a: File, b: File): boolean {
  return a.name === b.name && a.size === b.size && a.lastModified === b.lastModified
}
