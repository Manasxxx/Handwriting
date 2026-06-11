import { finalCta } from "@/content/site";
import styles from "./FinalCta.module.css";

export default function FinalCta() {
  return (
    <section
      id="consultation"
      className={styles.section}
      aria-labelledby="cta-heading"
    >
      <div className={`container ${styles.inner}`}>
        <h2 id="cta-heading" className={styles.heading}>
          {finalCta.heading}
        </h2>
        <p className={styles.body}>{finalCta.body}</p>
        <div className={styles.actions}>
          {finalCta.actions.map((action) => (
            <a
              key={action.label}
              href={action.href}
              className={`btn ${action.primary ? "btn--primary" : "btn--ghost-dark"}`}
            >
              {action.label}
            </a>
          ))}
        </div>
        <span className={`placeholder-note ${styles.note}`}>
          {finalCta.placeholderNote}
        </span>
      </div>
      <div className={styles.mark} aria-hidden="true" />
    </section>
  );
}
