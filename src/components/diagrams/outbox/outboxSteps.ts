export type FailureScenario = 'none' | 'crash-before-ack' | 'ack-lost' | 'new-machine'

export type OutboxStepId =
  | 'web-erp'
  | 'sql-functions'
  | 'change-log'
  | 'desktop-pull'
  | 'desktop-process'
  | 'acknowledgement'
  | 'cursor-update'

export type OutboxStep = {
  id: OutboxStepId
  label: string
  shortLabel: string
  explanation: string
  snippet: { language: string; code: string }
  /** Cursor value shown after this step in the happy path (last acked log id). */
  cursorAfter: number
  /** Which change-log IDs are "delivered/in flight" after this step. */
  deliveredThrough: number | null
  /** Which IDs are highlighted as currently being processed. */
  activeIds: number[]
}

export const CHANGE_LOG_IDS = [101, 102, 103, 104, 105, 106, 107, 108, 109, 110] as const

export const INITIAL_CURSOR = 100

export const OUTBOX_STEPS: OutboxStep[] = [
  {
    id: 'web-erp',
    label: 'Web ERP',
    shortLabel: 'ERP',
    explanation:
      'A business write lands in the Abacux web ERP (inventory, accounting, CRM, etc.). That mutation is the source of truth for downstream desktop sync.',
    snippet: {
      language: 'json',
      code: `{ "event": "inventory.adjusted", "module": "inventory" }`,
    },
    cursorAfter: INITIAL_CURSOR,
    deliveredThrough: null,
    activeIds: [],
  },
  {
    id: 'sql-functions',
    label: 'SQL functions',
    shortLabel: 'SQL fn',
    explanation:
      'Centralized, module-aware SQL functions append a change-log row. Logging stays at the database boundary so every module path writes the same outbox shape.',
    snippet: {
      language: 'sql',
      code: `SELECT log_module_change('inventory', $payload);`,
    },
    cursorAfter: INITIAL_CURSOR,
    deliveredThrough: null,
    activeIds: [101],
  },
  {
    id: 'change-log',
    label: 'Module change log',
    shortLabel: 'Outbox',
    explanation:
      'Generated log IDs are monotonic sync positions per module. The outbox is the ordered feed desktops will pull—not a full dataset dump.',
    snippet: {
      language: 'sql',
      code: `-- illustrative\n-- (log_id, module, payload)\n-- 101..110 inventory changes`,
    },
    cursorAfter: INITIAL_CURSOR,
    deliveredThrough: null,
    activeIds: [101, 102, 103],
  },
  {
    id: 'desktop-pull',
    label: 'Desktop pull',
    shortLabel: 'Pull',
    explanation:
      'The desktop asks for changes after its per-machine cursor. It never needs the full history on every reconnect—only the incremental tail.',
    snippet: {
      language: 'sql',
      code: `SELECT * FROM module_change_log\nWHERE module = $1 AND log_id > $cursor\nORDER BY log_id LIMIT $n;`,
    },
    cursorAfter: INITIAL_CURSOR,
    deliveredThrough: 105,
    activeIds: [101, 102, 103, 104, 105],
  },
  {
    id: 'desktop-process',
    label: 'Desktop processing',
    shortLabel: 'Apply',
    explanation:
      'The client applies the batch locally. Apply must be idempotent so a repeated delivery (lost ack / retry) does not corrupt local state.',
    snippet: {
      language: 'json',
      code: `{ "apply": "idempotent", "batch": [101, 102, 103, 104, 105] }`,
    },
    cursorAfter: INITIAL_CURSOR,
    deliveredThrough: 105,
    activeIds: [101, 102, 103, 104, 105],
  },
  {
    id: 'acknowledgement',
    label: 'Acknowledgement',
    shortLabel: 'Ack',
    explanation:
      'After successful apply, the desktop acknowledges the highest processed log ID. Acknowledgement is what authorizes cursor movement—not mere delivery.',
    snippet: {
      language: 'json',
      code: `{ "machine_id": "M-42", "module": "inventory", "acked_log_id": 105 }`,
    },
    cursorAfter: INITIAL_CURSOR,
    deliveredThrough: 105,
    activeIds: [105],
  },
  {
    id: 'cursor-update',
    label: 'Machine cursor update',
    shortLabel: 'Cursor',
    explanation:
      'Server stores last_acked_log_id per machine per module. Next pull starts after that cursor. Delivery is at-least-once; cursor advances only on ack.',
    snippet: {
      language: 'sql',
      code: `UPDATE machine_cursor\nSET last_acked_log_id = 105\nWHERE machine_id = $1 AND module = $2;`,
    },
    cursorAfter: 105,
    deliveredThrough: 105,
    activeIds: [],
  },
]

export type OutboxViewState = {
  cursor: number
  deliveredThrough: number | null
  activeIds: number[]
  note: string
  pullPreview: number[]
}

function idsAfter(cursor: number, through: number): number[] {
  return CHANGE_LOG_IDS.filter((id) => id > cursor && id <= through)
}

export function getOutboxViewState(
  stepIndex: number,
  scenario: FailureScenario,
): OutboxViewState {
  const step = OUTBOX_STEPS[Math.min(Math.max(stepIndex, 0), OUTBOX_STEPS.length - 1)]
  if (!step) {
    return {
      cursor: INITIAL_CURSOR,
      deliveredThrough: null,
      activeIds: [],
      note: '',
      pullPreview: [],
    }
  }

  if (scenario === 'new-machine') {
    return {
      cursor: 0,
      deliveredThrough: null,
      activeIds: [],
      note: 'New machine: background job builds an initial snapshot on authentication; this machine starts its own cursor (not a shared global pointer).',
      pullPreview: [],
    }
  }

  if (scenario === 'crash-before-ack') {
    // Simulate: pulled and processed through 105, but crash before ack — cursor stays at 100.
    const locked = stepIndex >= 3
    return {
      cursor: INITIAL_CURSOR,
      deliveredThrough: locked ? 105 : step.deliveredThrough,
      activeIds: locked ? [101, 102, 103, 104, 105] : step.activeIds,
      note: locked
        ? 'Failure (a): client crashed before ack. Cursor stays at 100. Next pull returns the same 101–105 batch again.'
        : 'Failure (a) armed: continue to Pull/Process to see cursor remain unchanged after a crash-before-ack.',
      pullPreview: locked ? idsAfter(INITIAL_CURSOR, 105) : [],
    }
  }

  if (scenario === 'ack-lost') {
    const locked = stepIndex >= 5
    return {
      cursor: INITIAL_CURSOR,
      deliveredThrough: locked ? 105 : step.deliveredThrough,
      activeIds: locked ? [101, 102, 103, 104, 105] : step.activeIds,
      note: locked
        ? 'Failure (b): ack lost in transit. Server never advanced the cursor → duplicate delivery. Safe only because the client applies idempotently.'
        : 'Failure (b) armed: reach Ack to see duplicate-delivery risk when the ack never lands.',
      pullPreview: locked ? idsAfter(INITIAL_CURSOR, 105) : [],
    }
  }

  // Happy path
  return {
    cursor: step.cursorAfter,
    deliveredThrough: step.deliveredThrough,
    activeIds: step.activeIds,
    note:
      step.id === 'cursor-update'
        ? 'Happy path: ack received; cursor advanced to 105. Next pull starts at log_id > 105.'
        : 'Happy path: at-least-once delivery; cursor advances only after acknowledgement.',
    pullPreview:
      step.deliveredThrough != null ? idsAfter(step.cursorAfter === INITIAL_CURSOR && step.id !== 'cursor-update' ? INITIAL_CURSOR : step.cursorAfter, step.deliveredThrough) : [],
  }
}

export function getStepIndexById(id: OutboxStepId): number {
  return Math.max(
    0,
    OUTBOX_STEPS.findIndex((step) => step.id === id),
  )
}
