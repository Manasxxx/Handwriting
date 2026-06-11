import Image from "next/image";
import { brand, nav } from "@/content/site";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.row}`}>
        <a href="#top" className={styles.identity}>
          <Image
            src="/brand/primary-logo.jpeg"
            alt="Likhawat nib-face logo"
            width={62}
            height={62}
            priority
            className={styles.logo}
          />
          <span className={styles.brand}>{brand.name}</span>
        </a>

        <nav className={styles.nav} aria-label="Primary">
          {nav.links.map((link) => (
            <a key={link.href} href={link.href} className={styles.link}>
              {link.label}
            </a>
          ))}
          <a href={nav.cta.href} className="btn btn--ink">
            {nav.cta.label}
          </a>
        </nav>
      </div>
    </header>
  );
}
