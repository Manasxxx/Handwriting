import Image from "next/image";
import { howItWorks } from "@/content/site";
import styles from "./HowItWorks.module.css";

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className={styles.section}
      aria-labelledby="how-heading"
    >
      <div className="container">
        <div className={styles.top}>
          <div className={styles.head}>
            <span className="eyebrow">{howItWorks.eyebrow}</span>
            <h2 id="how-heading" className="h2">
              {howItWorks.heading}
            </h2>
            <p className={styles.intro}>{howItWorks.intro}</p>
          </div>

          <aside className={styles.prepNote}>
            <div className={styles.prepTop}>
              <strong>{howItWorks.prepNote.title}</strong>
              <Image
                src="/brand/secondary-logo.jpeg"
                alt=""
                width={58}
                height={58}
                className={styles.prepMark}
              />
            </div>
            <p>{howItWorks.prepNote.body}</p>
          </aside>
        </div>

        <ol className={styles.steps}>
          {howItWorks.steps.map((step) => (
            <li key={step.number} className={styles.step}>
              <span className={styles.stepNum} aria-hidden="true">
                {step.number}
              </span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
