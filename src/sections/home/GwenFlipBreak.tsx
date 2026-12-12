import styles from './GwenFlipBreak.module.css'

/**
 * Gwen-dimension gravity break — upside-down city strip between home sections.
 * Purely atmospheric; content is decorative.
 */
export function GwenFlipBreak() {
  return (
    <section className={styles.break} aria-label="Spider-Verse dimension break">
      <div className={styles.rail}>
        <div className={styles.upright}>
          <p className={styles.kicker}>Portal seam</p>
          <h2 className={styles.title}>Same systems. Different gravity.</h2>
          <p className={styles.copy}>
            Query plans, sync cursors, and locks — rebuilt across every stack dimension I enter.
          </p>
        </div>

        <div className={styles.inverted} aria-hidden="true">
          <div className={styles.invertedInner}>
            <p className={styles.kicker}>Earth-65</p>
            <p className={styles.invertedTitle}>upside down · still shipping</p>
            <div className={styles.webs}>
              <span />
              <span />
              <span />
            </div>
            <div className={styles.skyline} />
          </div>
        </div>
      </div>
    </section>
  )
}
