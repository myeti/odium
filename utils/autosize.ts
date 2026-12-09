// Grows a <textarea> with its content. A no-op where CSS `field-sizing:
// content` is supported (the stylesheet handles it).
export function autosize(el: HTMLTextAreaElement): void {
  if (CSS.supports('field-sizing', 'content')) return
  el.style.blockSize = 'auto'
  el.style.blockSize = `${el.scrollHeight + el.offsetHeight - el.clientHeight}px`
}
