import { describe, expect, it } from 'vitest'
import {
  CHANGE_LOG_IDS,
  getOutboxViewState,
  INITIAL_CURSOR,
  OUTBOX_STEPS,
} from './outboxSteps'

describe('outboxSteps', () => {
  it('defines seven flow steps', () => {
    expect(OUTBOX_STEPS).toHaveLength(7)
    expect(CHANGE_LOG_IDS).toEqual([101, 102, 103, 104, 105, 106, 107, 108, 109, 110])
  })

  it('advances cursor only on the final happy-path step', () => {
    const beforeAck = getOutboxViewState(5, 'none')
    const afterCursor = getOutboxViewState(6, 'none')
    expect(beforeAck.cursor).toBe(INITIAL_CURSOR)
    expect(afterCursor.cursor).toBe(105)
  })

  it('keeps cursor unchanged when client crashes before ack', () => {
    const state = getOutboxViewState(4, 'crash-before-ack')
    expect(state.cursor).toBe(INITIAL_CURSOR)
    expect(state.pullPreview).toEqual([101, 102, 103, 104, 105])
    expect(state.note.toLowerCase()).toContain('crashed')
  })

  it('describes duplicate delivery when ack is lost', () => {
    const state = getOutboxViewState(5, 'ack-lost')
    expect(state.cursor).toBe(INITIAL_CURSOR)
    expect(state.note.toLowerCase()).toContain('idempotent')
  })

  it('starts a new machine with its own cursor and snapshot note', () => {
    const state = getOutboxViewState(0, 'new-machine')
    expect(state.cursor).toBe(0)
    expect(state.note.toLowerCase()).toContain('snapshot')
  })
})
