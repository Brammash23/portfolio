import type { ReactNode } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeSlug from 'rehype-slug'
import rehypeAutolinkHeadings from 'rehype-autolink-headings'
import rehypeSanitize, { defaultSchema } from 'rehype-sanitize'
import type { Components } from 'react-markdown'
import { CodeBlock } from './CodeBlock'
import styles from './MarkdownBody.module.css'

const sanitizeSchema = {
  ...defaultSchema,
  attributes: {
    ...defaultSchema.attributes,
    code: [...(defaultSchema.attributes?.code ?? []), ['className']],
    span: [...(defaultSchema.attributes?.span ?? []), ['className']],
    pre: [...(defaultSchema.attributes?.pre ?? []), ['className']],
    a: [...(defaultSchema.attributes?.a ?? []), ['className'], ['ariaHidden'], ['tabIndex']],
    h1: [...(defaultSchema.attributes?.h1 ?? []), ['id'], ['className']],
    h2: [...(defaultSchema.attributes?.h2 ?? []), ['id'], ['className']],
    h3: [...(defaultSchema.attributes?.h3 ?? []), ['id'], ['className']],
    h4: [...(defaultSchema.attributes?.h4 ?? []), ['id'], ['className']],
    h5: [...(defaultSchema.attributes?.h5 ?? []), ['id'], ['className']],
    h6: [...(defaultSchema.attributes?.h6 ?? []), ['id'], ['className']],
  },
}

type MarkdownBodyProps = {
  content: string
}

function extractText(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(extractText).join('')
  if (node && typeof node === 'object' && 'props' in node) {
    const props = node.props as { children?: ReactNode }
    return extractText(props.children)
  }
  return ''
}

const components: Components = {
  code({ className, children, ...props }) {
    const text = extractText(children).replace(/\n$/, '')
    const match = /language-([\w-]+)/.exec(className ?? '')
    const isBlock = Boolean(match) || text.includes('\n')

    if (isBlock) {
      return <CodeBlock code={text} language={match?.[1] ?? 'text'} />
    }

    return (
      <code className={styles.inlineCode} {...props}>
        {children}
      </code>
    )
  },
  pre({ children }) {
    return <>{children}</>
  },
  a({ href, children, ...props }) {
    const external = href?.startsWith('http')
    return (
      <a href={href} {...props} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
        {children}
      </a>
    )
  },
}

export function MarkdownBody({ content }: MarkdownBodyProps) {
  return (
    <div className={styles.markdown}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[
          rehypeSlug,
          [
            rehypeAutolinkHeadings,
            {
              behavior: 'append',
              properties: {
                className: [styles.anchor],
                ariaHidden: true,
                tabIndex: -1,
              },
              content: {
                type: 'text',
                value: '#',
              },
            },
          ],
          [rehypeSanitize, sanitizeSchema],
        ]}
        components={components}
      >
        {content}
      </ReactMarkdown>
    </div>
  )
}
