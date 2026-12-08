import { useCallback, useId, useState, type KeyboardEvent } from 'react'
import {
  CHANGE_LOG_IDS,
  getOutboxViewState,
  OUTBOX_STEPS,
  type FailureScenario,
} from './outboxSteps'
import styles from './OutboxCursorDiagram.module.css'

const FAILURES: Array<{ id: FailureScenario; label: string }> = [
  { id: 'none', label: 'Happy path' },
  { id: 'crash-before-ack', label: '(a) Crash before ack' },
  { id: 'ack-lost', label: '(b) Ack lost' },
  { id: 'new-machine', label: '(c) New machine' },
]

export function OutboxCursorDiagram() {
  const labelId = useId()
  const [stepIndex, setStepIndex] = useState(0)
  const [scenario, setScenario] = useState<FailureScenario>('none')

  const step = OUTBOX_STEPS[stepIndex] ?? OUTBOX_STEPS[0]!
  const view = getOutboxViewState(stepIndex, scenario)

  const go = useCallback((next: number) => {
    setStepIndex(Math.min(OUTBOX_STEPS.length - 1, Math.max(0, next)))
  }, [])

  const onStepperKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      event.preventDefault()
      go(index + 1)
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      event.preventDefault()
      go(index - 1)
    } else if (event.key === 'Home') {
      event.preventDefault()
      go(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      go(OUTBOX_STEPS.length - 1)
    }
  }

  return (
    <div className={styles.wrap}>
      <p className={styles.kicker}>Interactive architecture</p>
      <h3 className={styles.heading} id={labelId}>
        Outbox + per-machine cursor
      </h3>
      <p className={styles.semantics}>
        At-least-once delivery · cursor advances only on acknowledgement · client applies
        changes idempotently · new machines get an initial snapshot and their own cursor
      </p>

      <div className={styles.layout}>
        <div>
          <ol className={styles.stepper} aria-labelledby={labelId}>
            {OUTBOX_STEPS.map((item, index) => {
              const selected = index === stepIndex
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    className={[styles.stepButton, selected ? styles.stepActive : ''].join(' ')}
                    aria-current={selected ? 'step' : undefined}
                    aria-pressed={selected}
                    onClick={() => go(index)}
                    onKeyDown={(event) => onStepperKeyDown(event, index)}
                  >
                    <span className={styles.stepIndex}>{index + 1}</span>
                    <span>{item.label}</span>
                  </button>
                </li>
              )
            })}
          </ol>

          <div className={styles.controls}>
            <button type="button" onClick={() => go(stepIndex - 1)} disabled={stepIndex === 0}>
              Previous
            </button>
            <button
              type="button"
              onClick={() => go(stepIndex + 1)}
              disabled={stepIndex === OUTBOX_STEPS.length - 1}
            >
              Next
            </button>
          </div>
        </div>

        <div className={styles.detail}>
          <div className={styles.panel}>
            <p className={styles.panelTitle}>
              Step {stepIndex + 1}: {step.label}
            </p>
            <p className={styles.explanation}>{step.explanation}</p>
            <pre className={styles.snippet}>
              <code>
                {step.snippet.language}
                {'\n'}
                {step.snippet.code}
              </code>
            </pre>
          </div>

          <div className={styles.stateGrid}>
            <div className={styles.panel} aria-live="polite">
              <p className={styles.panelTitle}>Machine cursor</p>
              <p className={styles.cursorValue}>{view.cursor}</p>
              <p className={styles.note}>{view.note}</p>
            </div>

            <div className={styles.panel} aria-live="polite">
              <p className={styles.panelTitle}>Change log (101–110)</p>
              <ul className={styles.logList}>
                {CHANGE_LOG_IDS.map((id) => {
                  const acked = id <= view.cursor
                  const active = view.activeIds.includes(id)
                  const delivered =
                    view.deliveredThrough != null && id > view.cursor && id <= view.deliveredThrough
                  return (
                    <li
                      key={id}
                      className={[
                        active ? styles.logActive : '',
                        delivered ? styles.logDelivered : '',
                        acked ? styles.logAcked : '',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                      title={
                        acked
                          ? 'Acknowledged / behind cursor'
                          : active
                            ? 'Active in this step'
                            : delivered
                              ? 'Delivered / in flight'
                              : 'Pending'
                      }
                    >
                      {id}
                    </li>
                  )
                })}
              </ul>
              {view.pullPreview.length > 0 ? (
                <p className={styles.note}>
                  Next/current pull batch: {view.pullPreview.join(', ')}
                </p>
              ) : null}
            </div>
          </div>

          <div className={styles.panel}>
            <p className={styles.failureLabel} id={`${labelId}-failures`}>
              Failure scenarios
            </p>
            <div
              className={styles.failureButtons}
              role="group"
              aria-labelledby={`${labelId}-failures`}
            >
              {FAILURES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={scenario === item.id ? styles.failureActive : undefined}
                  aria-pressed={scenario === item.id}
                  onClick={() => setScenario(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <ol className={styles.fallback}>
        <li>Web ERP records a business write.</li>
        <li>SQL functions append a module-aware change-log row (outbox).</li>
        <li>Log IDs act as monotonic sync positions.</li>
        <li>Desktop pulls changes after its per-machine cursor.</li>
        <li>Desktop applies the batch idempotently.</li>
        <li>Desktop acknowledges the highest processed log ID.</li>
        <li>Cursor advances only on ack (at-least-once delivery).</li>
        <li>
          Failures: crash before ack → same batch returns; ack lost → duplicate delivery requires
          idempotent apply; new machine → initial snapshot + own cursor.
        </li>
      </ol>

      <p className={styles.caption}>
        Illustrative, simplified model. Employer-specific schemas are not published. Delivery is
        at-least-once—not exactly-once.
      </p>
    </div>
  )
}
