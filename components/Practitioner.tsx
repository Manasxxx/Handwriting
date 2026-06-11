import { practitioner, results } from "@/content/site";
import styles from "./Practitioner.module.css";

export default function Practitioner() {
  return (
    <section id="about" className={styles.section} aria-labelledby="about-heading">
      <div className={`container ${styles.inner}`}>
        <div>
          <span className="eyebrow">{practitioner.eyebrow}</span>
          <h2 id="about-heading" className="h2">
            {practitioner.heading}
          </h2>
          {practitioner.paragraphs.map((paragraph) => (
            <p key={paragraph} className={styles.body}>
              {paragraph}
            </p>
          ))}
          <span className="placeholder-note">{practitioner.placeholderNote}</span>
        </div>

        <div className={styles.results}>
          <span className="eyebrow">{results.eyebrow}</span>
          <h2 className="h2">{results.heading}</h2>
          <span className="placeholder-note">{results.placeholderNote}</span>
        </div>
      </div>
    </section>
  );
}
