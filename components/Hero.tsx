import Image from "next/image";
import { hero } from "@/content/site";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <h1 id="hero-heading" className={styles.headline}>
            {hero.headline}
          </h1>

          <div className={styles.detail}>
            <p className={styles.lede}>{hero.lede}</p>
            <div className={styles.actions}>
              <a href={hero.primary.href} className="btn btn--primary">
                {hero.primary.label}
              </a>
              <a href={hero.secondary.href} className="btn btn--ghost-dark">
                {hero.secondary.label}
              </a>
            </div>
          </div>
        </div>

        <div className={styles.figure}>
          <Image
            src="/brand/primary-logo.jpeg"
            alt="Likhawat nib-face logo"
            width={320}
            height={320}
            priority
            className={styles.logo}
          />
        </div>
      </div>

      <div className={styles.mark} aria-hidden="true" />
    </section>
  );
}
