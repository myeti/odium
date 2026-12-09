import type { ComponentPropsWithoutRef, ElementType } from 'react'

type LinkProps = ComponentPropsWithoutRef<'a'> & {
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
  if (as === 'a') return <a href={to} {...props} />
  const As = as
  return <As to={to} {...props} />
}
