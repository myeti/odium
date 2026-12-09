// Tone modifiers (see sass/tools/_tones.scss) as boolean props.
export type ToneProps = {
  // Style.
  main?: boolean
  danger?: boolean
  warn?: boolean
  success?: boolean
  invert?: boolean
  // Appearance.
  soft?: boolean
  plain?: boolean
}

const names = ['main', 'danger', 'warn', 'success', 'invert', 'soft', 'plain'] as const

// The modifier classes for the tone props that are set.
export function toneClasses(props: ToneProps): string[] {
  return names.filter((name) => props[name])
}
