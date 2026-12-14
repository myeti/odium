import { useEffect, type ComponentPropsWithRef, type ReactNode, type Ref } from 'react'
import { cx, setFiles } from '../../utils'
import { Icon } from '../_internal/Icon'
import { InputBox } from '../_internal/InputBox'
import { useControl, type ControlProps } from '../_internal/useControl'
import { useControllable } from '../_internal/useControllable'
import { useMergedRef } from '../_internal/useMergedRef'

type NativeProps = Omit<
  ComponentPropsWithRef<'input'>,
  keyof ControlProps | 'type' | 'value' | 'defaultValue' | 'onChange' | 'placeholder'
>

export type FileInputProps = ControlProps &
  NativeProps & {
    accept?: string
    multiple?: boolean
    value?: File[]
    defaultValue?: File[]
    onChange?: (value: File[]) => void
    placeholder?: string
    buttonLabel?: string
    clearLabel?: string
    // Replaces the native input and its label; receives the props to spread on your control.
    renderMain?: (props: Record<string, unknown>) => ReactNode
  }

const noFiles: File[] = []

export function FileInput(props: FileInputProps) {
  const {
    id: _id,
    schema,
    icon,
    left,
    right,
    required,
    disabled,
    requiredMessage,
    small,
    className,
    style,
    main,
    danger,
    warn,
    success,
    invert,
    soft,
    plain,
    value: valueProp,
    defaultValue = noFiles,
    onChange,
    placeholder = 'No file selected',
    buttonLabel = 'Browse…',
    clearLabel = 'Clear',
    renderMain,
    ref,
    ...native
  } = props
  const [value, setValue] = useControllable(valueProp, defaultValue, onChange)
  const { id, el, boxProps, controlProps } = useControl(props, value)
  const setEl = useMergedRef(el as Ref<HTMLInputElement>, ref)

  // Keeps the native input (what the form submits) in sync with a value set
  // from outside, e.g. a reset to [].
  useEffect(() => {
    const input = el.current as HTMLInputElement | null
    const list = input?.files
    if (!input || !list) return
    if (list.length !== value.length || value.some((file, i) => list[i] !== file)) setFiles(input, value)
  }, [el, value])

  const clear = () => {
    const input = el.current as HTMLInputElement | null
    if (input) setFiles(input, [])
    setValue([])
    // The clear button disappears: keep the focus in the control.
    input?.focus()
  }

  const names = value.map((file) => file.name).join(', ')

  return (
    <InputBox
      {...boxProps}
      className={cx('file-input', boxProps.className)}
      extra={
        value.length > 0 &&
        !disabled && (
          <button className="input_button" type="button" aria-label={clearLabel} onClick={clear}>
            <Icon name="close" />
          </button>
        )
      }
    >
      {renderMain ? (
        renderMain(controlProps)
      ) : (
        <>
          <input
            ref={setEl}
            className="file-input_control"
            type="file"
            onChange={(e) => setValue(Array.from(e.target.files ?? []))}
            {...native}
            {...controlProps}
          />
          <label className="file-input_trigger" htmlFor={id}>
            <span className="file-input_button">{buttonLabel}</span>
            <span className={cx('file-input_names', !value.length && 'empty')}>{names || placeholder}</span>
          </label>
        </>
      )}
    </InputBox>
  )
}
