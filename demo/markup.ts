// The HTML an example renders, for the styleguide's "HTML / CSS" code: what
// the Vue and React components output — the same markup — cleaned and
// indented. Demo-only parts (between `<!-- demo -->` and `<!-- /demo -->`)
// are left out, framework bookkeeping too; an SVG's drawing is elided.

const voids = new Set(['area', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr'])
const indentUnit = '  '

const escapeText = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const escapeAttr = (value: string) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;')

// Attributes worth showing: not Vue's scoping ones, not empty styles.
function attributes(el: Element): string {
  return [...el.attributes]
    .filter((a) => !a.name.startsWith('data-v-') && !(a.name === 'style' && !a.value.trim()))
    .map((a) => (a.value === '' ? ` ${a.name}` : ` ${a.name}="${escapeAttr(a.value)}"`))
    .join('')
}

// The nodes to print: comments dropped, demo-only runs skipped, blank text
// dropped.
function children(node: Node): Node[] {
  const kept: Node[] = []
  let skipping = false
  for (const child of node.childNodes) {
    if (child.nodeType === Node.COMMENT_NODE) {
      const text = (child as Comment).data.trim()
      if (text === 'demo') skipping = true
      else if (text === '/demo') skipping = false
      continue
    }
    if (skipping) continue
    if (child.nodeType === Node.TEXT_NODE && !child.textContent?.trim()) continue
    kept.push(child)
  }
  return kept
}

function print(node: Node, depth: number): string {
  const pad = indentUnit.repeat(depth)
  if (node.nodeType === Node.TEXT_NODE) {
    return pad + escapeText(node.textContent!.replace(/\s+/g, ' ').trim())
  }
  if (node.nodeType !== Node.ELEMENT_NODE) return ''

  const el = node as Element
  const tag = el.tagName.toLowerCase()
  const open = `<${el.localName}${attributes(el)}>`
  if (voids.has(tag)) return pad + open
  // Icons and charts: the drawing is generated, not written.
  if (tag === 'svg') return `${pad}${open}…</svg>`

  const kids = children(el)
  const close = `</${el.localName}>`
  if (!kids.length) return pad + open + close
  // Short text only: on one line.
  if (kids.length === 1 && kids[0].nodeType === Node.TEXT_NODE) {
    const line = pad + open + print(kids[0], 0) + close
    if (line.length <= 100) return line
  }
  return [pad + open, ...kids.map((kid) => print(kid, depth + 1)), pad + close].join('\n')
}

export function markup(root: Element | null | undefined): string {
  if (!root) return ''
  return children(root)
    .map((node) => print(node, 0))
    .filter(Boolean)
    .join('\n')
}
