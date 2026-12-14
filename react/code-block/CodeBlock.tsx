// The code from `code` (also what is copied); children can replace its
// rendering, e.g. with highlighted markup.
import { useEffect, useRef, useState, type ComponentPropsWithRef, type ReactNode } from 'react'
import { cx } from '../../utils'
import { Button } from '../button/Button'
import { Icon } from '../_internal/Icon'

export type CodeBlockProps = Omit<ComponentPropsWithRef<'figure'>, 'title' | 'children'> & {
  code?: string
  // Header: a file name or a caption, and the language.
  title?: string
  language?: string
  // A copy button (needs `code`).
  copy?: boolean
  lineNumbers?: boolean
  copyLabel?: string
  copiedLabel?: string
  children?: ReactNode
}

export function CodeBlock({
  code = '',
  title,
  language,
  copy = true,
  lineNumbers,
  copyLabel = 'Copy',
  copiedLabel = 'Copied',
  className,
  children,
  ...props
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false)
  const mounted = useRef(true)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
      clearTimeout(timer.current)
    }
  }, [])

  const onCopy = async () => {
    if (!navigator.clipboard?.writeText) return
    try {
      await navigator.clipboard.writeText(code)
    } catch {
      return
    }
    if (!mounted.current) return
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 2000)
  }

  const button = copy && code && (
    <Button
      className="code-block_copy"
      small
      soft
      iconLeft={<Icon name={copied ? 'check' : 'copy'} />}
      onClick={onCopy}
    >
      {copied ? copiedLabel : copyLabel}
    </Button>
  )
  const lines = code.replace(/\n$/, '').split('\n')

  return (
    <figure className={cx('code-block', lineNumbers && 'lines', className)} {...props}>
      {title || language ? (
        <figcaption className="code-block_header">
          <span className="code-block_title">{title}</span>
          {language && <span className="code-block_language">{language}</span>}
          {button}
        </figcaption>
      ) : (
        button
      )}
      <pre className="code-block_pre">
        <code>
          {children ??
            (lineNumbers
              ? lines.map((line, i) => (
                  <span key={i} className="code-block_line">
                    {line || ' '}
                  </span>
                ))
              : code)}
        </code>
      </pre>
      <span className="code-block_status" role="status">
        {copied ? copiedLabel : ''}
      </span>
    </figure>
  )
}
