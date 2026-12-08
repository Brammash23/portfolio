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
        Open to {profile.openTo.targets.join(', ').toLowerCase()} roles in junior .NET /
        ASP.NET Core and backend engineering.
      </p>
      <div className={styles.actions}>
        {!isTodo(profile.links.email) ? (
          <Button href={`mailto:${profile.links.email}`} variant="primary">
            Email me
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
