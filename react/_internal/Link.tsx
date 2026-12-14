import type { ComponentPropsWithRef, ElementType } from 'react'

type LinkProps = ComponentPropsWithRef<'a'> & {
  // Route. Renders `as` (or an <a>) when set, `fallback` otherwise.
  to?: string
  // Router link component, receives `to` (e.g. react-router's Link).
  as?: ElementType
  fallback?: 'div' | 'button'
}

export function Link({ to, as = 'a', fallback = 'div', ...props }: LinkProps) {
  if (to === undefined) {
    const Fallback = fallback
    return <Fallback {...(fallback === 'button' && { type: 'button' })} {...(props as object)} />
  }
  const external = /^([a-z][a-z\d+.-]*:|\/\/)/i.test(to)
  if (as === 'a' || external) return <a href={to} {...props} />
  const As = as
  return <As to={to} {...props} />
}
