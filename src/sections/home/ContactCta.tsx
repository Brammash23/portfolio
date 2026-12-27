import { Button } from '@/components/ui/Button'
import { isTodo, profile } from '@/lib/data'
import styles from './ContactCta.module.css'

export function ContactCta() {
  return (
    <section className={`section ${styles.section}`} aria-labelledby="contact-cta-heading">
      <h2 id="contact-cta-heading" className={styles.title}>
        Let’s talk backend systems
      </h2>
      <p className={styles.body}>
        Open to {profile.openTo.targets.join(', ').toLowerCase()} Backend Software Developer
        roles. C#, PHP, and SQL are all part of the production stack.
      </p>
      <div className={styles.actions}>
        {!isTodo(profile.links.email) ? (
          <Button href={`mailto:${profile.links.email}`} variant="primary">
            Email me
          </Button>
        ) : null}
        {!isTodo(profile.links.resumePdf) ? (
          <Button href={profile.links.resumePdf} variant="secondary" download>
            Download resume
          </Button>
        ) : null}
        <Button to="/contact" variant="secondary">
          Contact page
        </Button>
        <Button
          href={profile.links.github}
          variant="ghost"
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </Button>
      </div>
    </section>
  )
}
