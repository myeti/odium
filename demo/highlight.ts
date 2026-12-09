// A tiny highlighter for the demo's Vue single-file components: comments,
// strings, tags, attributes and keywords, as CodeBlock tokens
// (`.code-block_token.<kind>`). Returns HTML (the source is escaped).

const escape = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const keywords =
  'import|from|export|default|const|let|var|function|return|if|else|for|of|in|new|await|async|as|type|interface|true|false|null|undefined|typeof'

const pattern = new RegExp(
  [
    String.raw`(?<comment><!--[\s\S]*?-->|\/\/[^\n]*|\/\*[\s\S]*?\*\/)`,
    String.raw`(?<string>'(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"|\x60(?:\\.|[^\x60\\])*\x60)`,
    String.raw`(?<element></?[A-Za-z][\w.-]*|/?>)`,
    String.raw`(?<attr>[:@#]?[\w.:-]+(?==))`,
    String.raw`(?<keyword>\b(?:${keywords})\b)`,
  ].join('|'),
  'g',
)

export function highlight(source: string): string {
  let html = ''
  let last = 0
  for (const match of source.matchAll(pattern)) {
    const kind = Object.entries(match.groups ?? {}).find(([, value]) => value !== undefined)?.[0]
    html +=
      escape(source.slice(last, match.index)) + `<span class="code-block_token ${kind}">${escape(match[0])}</span>`
    last = match.index + match[0].length
  }
  return html + escape(source.slice(last))
}
