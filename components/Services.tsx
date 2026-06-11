import { services } from "@/content/site";
import styles from "./Services.module.css";

export default function Services() {
  return (
    <section
      id="sessions"
      className={styles.section}
      aria-labelledby="services-heading"
    >
      <div className="container">
        <div className={styles.head}>
          <span className="eyebrow">{services.eyebrow}</span>
          <h2 id="services-heading" className="h2">
            {services.heading}
          </h2>
        </div>

        <div className={styles.grid}>
          {services.items.map((service) => (
            <article key={service.title} className={styles.card}>
              <h3>{service.title}</h3>
              <p>{service.body}</p>
              <a href={service.cta.href} className={styles.cta}>
                {service.cta.label} <span aria-hidden="true">→</span>
              </a>
            </article>
          ))}
        </div>

        <p className={styles.pricing}>{services.pricingNote}</p>
      </div>
    </section>
  );
}
