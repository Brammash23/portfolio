import { lazy, Suspense, useEffect, useState } from 'react'
import styles from './CodeBlock.module.css'

const HighlightedCode = lazy(async () => {
  const mod = await import('./HighlightedCode')
  return { default: mod.HighlightedCode }
})

type CodeBlockProps = {
  code: string
  language?: string
}

export function CodeBlock({ code, language = 'text' }: CodeBlockProps) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 1600)
    return () => window.clearTimeout(timer)
  }, [copied])

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return (
    <figure className={styles.figure}>
      <div className={styles.toolbar}>
        <span className={styles.lang}>{language}</span>
        <button type="button" className={styles.copy} onClick={() => void onCopy()}>
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <Suspense
        fallback={
          <pre className={styles.pre}>
            <code>{code}</code>
          </pre>
        }
      >
        <HighlightedCode code={code} language={language} className={styles.pre} />
      </Suspense>
    </figure>
  )
}
