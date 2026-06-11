import { definition } from "@/content/site";
import styles from "./Definition.module.css";

export default function Definition() {
  return (
    <section className={styles.section} aria-labelledby="definition-heading">
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <span className="eyebrow eyebrow--dark">{definition.eyebrow}</span>
          <h2 id="definition-heading" className="h2">
            {definition.heading}
          </h2>
          {definition.paragraphs.map((paragraph) => (
            <p key={paragraph} className={styles.body}>
              {paragraph}
            </p>
          ))}
        </div>

        <div className={styles.cards}>
          {[definition.is, definition.isNot].map((card) => (
            <div key={card.title} className={styles.card}>
              <h3>{card.title}</h3>
              <ul>
                {card.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
