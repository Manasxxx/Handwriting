import { faq } from "@/content/site";
import styles from "./Faq.module.css";

export default function Faq() {
  return (
    <section id="faq" className={styles.section} aria-labelledby="faq-heading">
      <div className={`container ${styles.inner}`}>
        <div className={styles.head}>
          <span className="eyebrow">{faq.eyebrow}</span>
          <h2 id="faq-heading" className="h2">
            {faq.heading}
          </h2>
        </div>

        <div className={styles.list}>
          {faq.items.map((item) => (
            <details key={item.q} className={styles.item}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
