// Resolved values of design tokens (`--od-<name>`), read from the page and
// read again whenever the root's theme, density or inline style (a brand
// color set at runtime) changes. Colors are resolved through a probe, so
// derived ones (`oklch(from …)`) show their actual value.
import { onMounted, onUnmounted, ref } from 'vue'

export function useTokens(names: readonly string[]) {
  const values = ref<Record<string, string>>({})
  const read = () => {
    const style = getComputedStyle(document.documentElement)
    const probe = document.createElement('span')
    document.body.append(probe)
    values.value = Object.fromEntries(
      names.map((name) => {
        if (!name.startsWith('color-')) return [name, style.getPropertyValue(`--od-${name}`).trim()]
        probe.style.color = `var(--od-${name})`
        return [name, getComputedStyle(probe).color]
      }),
    )
    probe.remove()
  }
  const observer = new MutationObserver(read)
  onMounted(() => {
    read()
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['style', 'data-theme', 'data-density'],
    })
  })
  onUnmounted(() => observer.disconnect())
  return values
}
