// Standard Schema v1 (https://standardschema.dev), implemented by zod (3.24+),
// valibot, arktype… The interface is copied from the spec, as it recommends,
// so Odium has no runtime dependency on any validation library.
export interface StandardSchemaV1<Input = unknown, Output = Input> {
  readonly '~standard': {
    readonly version: 1
    readonly vendor: string
    readonly validate: (value: unknown) => StandardResult<Output> | Promise<StandardResult<Output>>
    readonly types?: { readonly input: Input; readonly output: Output } | undefined
  }
}

type StandardResult<Output> =
  | { readonly value: Output; readonly issues?: undefined }
  | { readonly issues: ReadonlyArray<{ readonly message: string }> }

export type Schema = StandardSchemaV1

// First issue's message, or undefined when the value is valid.
export async function validate(schema: Schema | undefined, value: unknown): Promise<string | undefined> {
  if (!schema) return undefined
  const result = await schema['~standard'].validate(value)
  return result.issues?.[0]?.message
}

export function isEmpty(value: unknown): boolean {
  return value === undefined || value === null || value === '' || (Array.isArray(value) && value.length === 0)
}

// On a control's `invalid` event (fired on each invalid control when its form
// is submitted, or by `checkValidity()`): cancels the browser's bubble, the
// error being shown by the Field, and focuses the control if it's the first
// invalid one of its form — so a plain `<form>` validates like a native one.
export function onInvalid(event: Event) {
  event.preventDefault()
  if (!(event.target instanceof HTMLElement)) return
  const control = event.target as HTMLElement & { form?: HTMLFormElement | null }
  const first = control.form?.querySelector(':invalid:not(fieldset)') ?? control
  if (first === control) control.focus()
}
