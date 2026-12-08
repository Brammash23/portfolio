import { lazy, Suspense, type ReactNode } from 'react'
import type { CaseStudy } from '@/types/schemas'

const N1QueryDiagram = lazy(async () => {
  const mod = await import('./N1QueryDiagram')
  return { default: mod.N1QueryDiagram }
})

const CrmSyncDiagram = lazy(async () => {
  const mod = await import('./CrmSyncDiagram')
  return { default: mod.CrmSyncDiagram }
})

const ExportPipelineDiagram = lazy(async () => {
  const mod = await import('./ExportPipelineDiagram')
  return { default: mod.ExportPipelineDiagram }
})

const OutboxCursorDiagram = lazy(async () => {
  const mod = await import('./outbox/OutboxCursorDiagram')
  return { default: mod.OutboxCursorDiagram }
})

const IdempotencyDiagram = lazy(async () => {
  const mod = await import('./IdempotencyDiagram')
  return { default: mod.IdempotencyDiagram }
})

const InventoryLockDiagram = lazy(async () => {
  const mod = await import('./InventoryLockDiagram')
  return { default: mod.InventoryLockDiagram }
})

const LanHubDiagram = lazy(async () => {
  const mod = await import('./LanHubDiagram')
  return { default: mod.LanHubDiagram }
})

type CaseStudyDiagramProps = {
  diagram: CaseStudy['diagram']
}

function Fallback() {
  return <p>Loading diagram…</p>
}

export function CaseStudyDiagram({ diagram }: CaseStudyDiagramProps) {
  if (!diagram) return null

  let content: ReactNode

  switch (diagram) {
    case 'n1':
      content = <N1QueryDiagram />
      break
    case 'crm':
      content = <CrmSyncDiagram />
      break
    case 'export-pipeline':
      content = <ExportPipelineDiagram />
      break
    case 'outbox-cursor':
      content = <OutboxCursorDiagram />
      break
    case 'idempotency':
      content = <IdempotencyDiagram />
      break
    case 'inventory-lock':
      content = <InventoryLockDiagram />
      break
    case 'lan-hub':
      content = <LanHubDiagram />
      break
    default:
      return null
  }

  return <Suspense fallback={<Fallback />}>{content}</Suspense>
}
