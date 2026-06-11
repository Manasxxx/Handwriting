import { audience } from "@/content/site";
import styles from "./Audience.module.css";

export default function Audience() {
  return (
    <section className={styles.section} aria-labelledby="audience-heading">
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <span className="eyebrow">{audience.eyebrow}</span>
          <h2 id="audience-heading" className="h2">
            {audience.heading}
          </h2>
          <p className={styles.intro}>{audience.intro}</p>
        </div>

        <ul className={styles.list}>
          {audience.groups.map((group) => (
            <li key={group.title} className={styles.item}>
              <b>{group.title}</b>
              <span>{group.body}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
