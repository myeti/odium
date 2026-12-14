import {
  useEffect,
  useRef,
  useState,
  type ComponentPropsWithRef,
  type DragEvent,
  type ReactNode,
  type Ref,
} from 'react'
import { acceptsFile, cx, formatSize, sameFile, setFiles } from '../../utils'
import { Icon } from '../_internal/Icon'
import { InputBox } from '../_internal/InputBox'
import { useControl, type ControlProps } from '../_internal/useControl'
import { useControllable } from '../_internal/useControllable'
import { useMergedRef } from '../_internal/useMergedRef'

type NativeProps = Omit<
  ComponentPropsWithRef<'input'>,
  keyof ControlProps | 'type' | 'value' | 'defaultValue' | 'onChange'
>

export type FileDropInputProps = ControlProps &
  NativeProps & {
    accept?: string
    multiple?: boolean
    value?: File[]
    defaultValue?: File[]
    onChange?: (value: File[]) => void
    dropLabel?: string
    browseLabel?: string
    removeLabel?: string
    // Replaces the drop zone; receives the props to spread on your control.
    renderMain?: (props: Record<string, unknown>) => ReactNode
  }

const noFiles: File[] = []

export function FileDropInput(props: FileDropInputProps) {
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
    dropLabel = 'Drop files here or',
    browseLabel = 'browse',
    removeLabel = 'Remove',
    renderMain,
    ref,
    ...native
  } = props
  const [value, setValue] = useControllable(valueProp, defaultValue, onChange)
  const { id, el, boxProps, controlProps } = useControl(props, value)
  const setEl = useMergedRef(el as Ref<HTMLInputElement>, ref)
  const [dragover, setDragover] = useState(false)
  // dragenter / dragleave also fire when crossing the zone's children.
  const depth = useRef(0)

  // Keeps the native input (what the form submits) in sync with a value set
  // from outside, e.g. a reset to [].
  useEffect(() => {
    const input = el.current as HTMLInputElement | null
    const list = input?.files
    if (!input || !list) return
    if (list.length !== value.length || value.some((file, i) => list[i] !== file)) setFiles(input, value)
  }, [el, value])

  const update = (files: File[]) => {
    const input = el.current as HTMLInputElement | null
    if (input) setFiles(input, files)
    setValue(files)
  }

  const onDragEnter = (event: DragEvent) => {
    event.preventDefault()
    depth.current++
    if (!disabled) setDragover(true)
  }

  const onDragLeave = () => {
    if (--depth.current <= 0) {
      depth.current = 0
      setDragover(false)
    }
  }

  const onDrop = (event: DragEvent) => {
    event.preventDefault()
    depth.current = 0
    setDragover(false)
    if (disabled) return
    const dropped = Array.from(event.dataTransfer.files).filter((file) => acceptsFile(file, native.accept))
    if (!dropped.length) return
    update(
      native.multiple
        ? [...value, ...dropped.filter((file) => !value.some((f) => sameFile(f, file)))]
        : dropped.slice(0, 1),
    )
  }

  const remove = (index: number) => {
    update(value.filter((_, i) => i !== index))
    // The remove button disappears: keep the focus in the control.
    el.current?.focus()
  }

  return (
    <InputBox {...boxProps} className={cx('file-drop-input', boxProps.className)} bare>
      {renderMain ? (
        renderMain(controlProps)
      ) : (
        <label
          className={cx('file-drop-input_zone', dragover && 'dragover')}
          htmlFor={id}
          onDragEnter={onDragEnter}
          onDragOver={(e) => e.preventDefault()}
          onDragLeave={onDragLeave}
          onDrop={onDrop}
        >
          <input
            ref={setEl}
            className="file-drop-input_control"
            type="file"
            onChange={(e) => setValue(Array.from(e.target.files ?? []))}
            {...native}
            {...controlProps}
          />
          <span className="file-drop-input_icon">
            <Icon name="upload" />
          </span>
          <span className="file-drop-input_text">
            {dropLabel} <span className="file-drop-input_browse">{browseLabel}</span>
          </span>
        </label>
      )}
      {value.length > 0 && (
        <ul className="file-drop-input_files">
          {value.map((file, i) => (
            <li key={`${file.name}-${file.size}-${file.lastModified}`} className="file-drop-input_file">
              <span className="file-drop-input_file-icon">
                <Icon name="file" />
              </span>
              <span className="file-drop-input_name">{file.name}</span>
              <span className="file-drop-input_size">{formatSize(file.size)}</span>
              <button
                className="input_button"
                type="button"
                aria-label={`${removeLabel} ${file.name}`}
                disabled={disabled}
                onClick={() => remove(i)}
              >
                <Icon name="close" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </InputBox>
  )
}
