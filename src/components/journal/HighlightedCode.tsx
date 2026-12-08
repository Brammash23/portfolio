import { useEffect, useState } from 'react'
import hljs from 'highlight.js/lib/core'
import sql from 'highlight.js/lib/languages/sql'
import json from 'highlight.js/lib/languages/json'
import csharp from 'highlight.js/lib/languages/csharp'
import php from 'highlight.js/lib/languages/php'
import typescript from 'highlight.js/lib/languages/typescript'
import bash from 'highlight.js/lib/languages/bash'
import plaintext from 'highlight.js/lib/languages/plaintext'
import 'highlight.js/styles/github-dark.css'

let registered = false

function ensureLanguages() {
  if (registered) return
  hljs.registerLanguage('sql', sql)
  hljs.registerLanguage('json', json)
  hljs.registerLanguage('csharp', csharp)
  hljs.registerLanguage('cs', csharp)
  hljs.registerLanguage('php', php)
  hljs.registerLanguage('typescript', typescript)
  hljs.registerLanguage('ts', typescript)
  hljs.registerLanguage('bash', bash)
  hljs.registerLanguage('shell', bash)
  hljs.registerLanguage('text', plaintext)
  hljs.registerLanguage('plaintext', plaintext)
  registered = true
}

type HighlightedCodeProps = {
  code: string
  language: string
  className?: string
}

export function HighlightedCode({ code, language, className }: HighlightedCodeProps) {
  const [html, setHtml] = useState<string | null>(null)

  useEffect(() => {
    ensureLanguages()
    const lang = language.toLowerCase()
    try {
      if (hljs.getLanguage(lang)) {
        setHtml(hljs.highlight(code, { language: lang }).value)
      } else {
        setHtml(hljs.highlightAuto(code).value)
      }
    } catch {
      setHtml(null)
    }
  }, [code, language])

  if (!html) {
    return (
      <pre className={className}>
        <code>{code}</code>
      </pre>
    )
  }

  return (
    <pre className={className}>
      <code className={`hljs language-${language}`} dangerouslySetInnerHTML={{ __html: html }} />
    </pre>
  )
}
