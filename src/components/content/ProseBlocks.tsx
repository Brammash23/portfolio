import type { ReactNode } from 'react'
import styles from './ProseBlocks.module.css'

type ProseBlocksProps = {
  text: string
  className?: string
}

type Block =
  | { type: 'paragraph'; text: string }
  | { type: 'code'; language: string; code: string }

function parseBlocks(text: string): Block[] {
  const normalized = text.replace(/\r\n/g, '\n').trim()
  if (!normalized) return []

  const blocks: Block[] = []
  const fence = /```(\w+)?\n([\s\S]*?)```/g
  let lastIndex = 0
  let match: RegExpExecArray | null

  while ((match = fence.exec(normalized)) !== null) {
    const before = normalized.slice(lastIndex, match.index).trim()
    if (before) {
      for (const part of before.split(/\n{2,}/)) {
        const paragraph = part.trim()
        if (paragraph) blocks.push({ type: 'paragraph', text: paragraph })
      }
    }
    blocks.push({
      type: 'code',
      language: match[1] ?? 'text',
      code: (match[2] ?? '').replace(/\n$/, ''),
    })
    lastIndex = match.index + match[0].length
  }

  const rest = normalized.slice(lastIndex).trim()
  if (rest) {
    // Treat indented SQL-looking chunks without fences as code when clearly SQL-ish.
    if (/^(SELECT|WITH|BEGIN|INSERT|UPDATE|DELETE|--)/i.test(rest) && rest.includes('\n')) {
      blocks.push({ type: 'code', language: 'sql', code: rest })
    } else {
      for (const part of rest.split(/\n{2,}/)) {
        const paragraph = part.trim()
        if (paragraph) blocks.push({ type: 'paragraph', text: paragraph })
      }
    }
  }

  return blocks
}

function renderInline(text: string): ReactNode[] {
  const parts = text.split(/(TODO(?::[^\n]*)?)/g)
  return parts.map((part, index) => {
    if (part.startsWith('TODO')) {
      return (
        <mark key={index} className={styles.todo}>
          {part}
        </mark>
      )
    }
    return <span key={index}>{part}</span>
  })
}

export function ProseBlocks({ text, className }: ProseBlocksProps) {
  const blocks = parseBlocks(text)

  return (
    <div className={[styles.prose, className].filter(Boolean).join(' ')}>
      {blocks.map((block, index) => {
        if (block.type === 'code') {
          return (
            <figure key={index} className={styles.codeFigure}>
              <figcaption className={styles.codeTab}>{block.language}</figcaption>
              <pre className={styles.pre}>
                <code>{block.code}</code>
              </pre>
            </figure>
          )
        }

        return (
          <p key={index} className={styles.paragraph}>
            {renderInline(block.text)}
          </p>
        )
      })}
    </div>
  )
}
