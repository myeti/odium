// Grows a <textarea> with its content. A no-op where CSS `field-sizing:
// content` is supported (the stylesheet handles it).
let nativeFieldSizing: boolean | undefined

export function autosize(el: HTMLTextAreaElement): void {
  nativeFieldSizing ??=
    typeof CSS !== 'undefined' && typeof CSS.supports === 'function' && CSS.supports('field-sizing', 'content')
  if (nativeFieldSizing) return
  el.style.blockSize = 'auto'
  if (el.scrollHeight > 0) el.style.blockSize = `${el.scrollHeight + el.offsetHeight - el.clientHeight}px`
}
