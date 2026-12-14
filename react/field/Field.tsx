import { useId, useMemo, useState, type ComponentPropsWithRef, type ReactNode } from 'react'
import { cx } from '../../utils'
import { FieldContext, type ControlBinding, type SuggestionsBinding } from './context'

export type FieldRenderProps = { id: string; labelId?: string; describedby: string; invalid: boolean }

export type FieldProps = Omit<ComponentPropsWithRef<'div'>, 'children'> & {
  label?: string
  id?: string
  hint?: string
  error?: string
  inline?: boolean
  // Nodes, or a function receiving the control id (for custom controls).
  children?: ReactNode | ((field: FieldRenderProps) => ReactNode)
}

export function Field({ label, id: idProp, hint, error, inline, className, children, ...props }: FieldProps) {
  const autoId = useId()
  const id = idProp ?? autoId
  const labelId = label ? `${autoId}-label` : undefined
  const errorId = `${autoId}-error`
  const hintId = hint ? `${autoId}-hint` : undefined
  const [message, setMessage] = useState<string>()
  const [labelFor, setLabelFor] = useState(true)
  const [control, setControl] = useState<ControlBinding | null>(null)
  const [suggestions, setSuggestions] = useState<SuggestionsBinding | null>(null)
  const shownError = error ?? message

  const context = useMemo(
    () => ({
      id,
      labelId,
      hintId,
      errorId,
      error,
      setMessage,
      setLabelFor,
      control,
      setControl,
      suggestions,
      setSuggestions,
    }),
    [id, labelId, hintId, errorId, error, control, suggestions],
  )

  const describedby = [hintId, errorId].filter(Boolean).join(' ')

  return (
    <FieldContext value={context}>
      <div className={cx('field', inline && 'inline', shownError && 'invalid', className)} {...props}>
        {(label || hint) && (
          <div className="field_header">
            {label && (
              <label id={labelId} className="field_label" htmlFor={labelFor ? id : undefined}>
                {label}
              </label>
            )}
            {hint && (
              <span id={hintId} className="field_hint">
                {hint}
              </span>
            )}
          </div>
        )}
        <div className="field_body">
          {typeof children === 'function' ? children({ id, labelId, describedby, invalid: !!shownError }) : children}
        </div>
        <p id={errorId} className="field_error" aria-live="polite">
          {shownError}
        </p>
      </div>
    </FieldContext>
  )
}
