import Image from "next/image";
import { brand, footer } from "@/content/site";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.identity}>
          <div className={styles.brandRow}>
            <Image
              src="/brand/primary-logo.jpeg"
              alt="Likhawat nib-face logo"
              width={48}
              height={48}
              className={styles.logo}
            />
            <span className={styles.brand}>{brand.name}</span>
          </div>
          <p className={styles.descriptor}>{footer.descriptor}</p>
        </div>

        <nav className={styles.nav} aria-label="Footer">
          {footer.links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
      </div>

      <div className={`container ${styles.legal}`}>
        <span>{footer.legal}</span>
      </div>
    </footer>
  );
}
