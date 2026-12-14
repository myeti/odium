// Chat: shared behavior of the Vue and React implementations.

// Keeps a scrolling log pinned to its bottom while it is there: new messages
// (or a message growing as it streams) stay in view, unless the reader has
// scrolled up to read older ones. Starts at the bottom. Returns a cleanup.
export function followBottom(el: HTMLElement): () => void {
  // How close to the bottom still counts as "at the bottom".
  const slack = 32
  let pinned = true
  const toBottom = () => (el.scrollTop = el.scrollHeight)
  const onScroll = () => (pinned = el.scrollHeight - el.scrollTop - el.clientHeight <= slack)
  const follow = () => pinned && toBottom()

  toBottom()
  el.addEventListener('scroll', onScroll, { passive: true })
  const mutations = new MutationObserver(follow)
  mutations.observe(el, { childList: true, subtree: true, characterData: true })
  const resize = new ResizeObserver(follow)
  resize.observe(el)

  return () => {
    el.removeEventListener('scroll', onScroll)
    mutations.disconnect()
    resize.disconnect()
  }
}

// Enter sends; Shift+Enter is a new line; nothing while an input method
// composes a character (Japanese, Chinese…).
export function isSendKey(event: KeyboardEvent): boolean {
  return event.key === 'Enter' && !event.shiftKey && !event.isComposing && event.keyCode !== 229
}
