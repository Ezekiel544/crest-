"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import styles from "./Footer.module.css";
import { BADGES } from "./badges";

const LOGO =
  "https://crestapp.ng/wp-content/uploads/2026/02/cropped-cropped-cropped-Group_1171275971-removebg-preview.webp";
const APP = "https://app.crestapp.ng";
const ease = [0.22, 1, 0.36, 1] as const;

const icon = (d: string) => (
  <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true">
    <path d={d} />
  </svg>
);

const SOCIALS: { label: string; href: string; icon: ReactNode }[] = [
  {
    label: "Facebook",
    href: "https://facebook.com/crestapp",
    icon: icon("M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"),
  },
  {
    label: "X",
    href: "https://twitter.com/crestappinfo",
    icon: icon("M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"),
  },
  {
    label: "Instagram",
    href: "https://instagram.com/crest_app",
    icon: (
      <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.4" cy="6.6" r="0.6" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: "TikTok",
    href: "https://tiktok.com/@crest.app",
    icon: icon("M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"),
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/2349069370727",
    icon: icon("M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"),
  },
];

const COMPANY = [
  { label: "About", href: "#why-us" },
  { label: "Features", href: "#features" },
  { label: "Blog", href: "/blog/" },
  { label: "Contact", href: "/contact/" },
];

const ACCESS = [
  { label: "Log in", href: `${APP}/login` },
  { label: "Open an account", href: `${APP}/register` },
];



export default function Footer() {
  const reduce = useReducedMotion();
  const item = {
    hidden: reduce ? {} : { opacity: 0, y: 28 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
  };

  return (
    <footer className={styles.footer} id="contact">
      <div className={styles.wrap}>
        <motion.div
          className={styles.cta}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.4 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: reduce ? 0 : 0.12 } } }}
        >
          <motion.h2 variants={item}>Start with a free account.</motion.h2>
          <motion.div className={styles.ctaBtns} variants={item}>
            <a className={styles.btnSolid} href={`${APP}/register`}>Open an account</a>
            <a className={styles.btnGhost} href={APP}>Open the web app</a>
          </motion.div>
        </motion.div>

        <motion.div
          className={styles.cols}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.2 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: reduce ? 0 : 0.1 } } }}
        >
          <motion.div className={styles.brand} variants={item}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className={styles.logo} src={LOGO} alt="Crest" />
            <p>
              Crest is Nigeria&rsquo;s trusted property platform for renters, landlords, shortlet owners and developers. Find, list, rent or manage properties securely, without unnecessary fees or middlemen.
            </p>
            <div className={styles.socials}>
              {SOCIALS.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                  {s.icon}
                </a>
              ))}
            </div>
          </motion.div>

          <motion.nav className={styles.col} variants={item} aria-label="Company">
            <h3>Company</h3>
            {COMPANY.map((l) => (
              <a key={l.label} href={l.href}>{l.label}</a>
            ))}
          </motion.nav>

          <motion.nav className={styles.col} variants={item} aria-label="Access Crest">
            <h3>Access Crest</h3>
            {ACCESS.map((l) => (
              <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>
            ))}
            <div className={styles.badges}>
              {BADGES.map((b) => (
                <a key={b.big} className={styles.badge} href={b.href} target="_blank" rel="noopener noreferrer">
                  {b.icon}
                  <span>
                    <small>{b.small}</small>
                    <strong>{b.big}</strong>
                  </span>
                </a>
              ))}
            </div>
          </motion.nav>

          <motion.div className={`${styles.col} ${styles.contact}`} variants={item}>
            <h3>Contact</h3>
            <p className={styles.help}>Need help or have a question?</p>
            <a href="mailto:support@crestapp.ng">support@crestapp.ng</a>
            <a href="tel:+2349069370727">+234 906 937 0727</a>
            <a href="https://wa.me/2349069370727" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
            <address className={styles.addr}>50, Yakoyo Road, Ojodu,<br />Lagos state.</address>
          </motion.div>
        </motion.div>

        <div className={styles.bottom}>
          <p>&copy; {new Date().getFullYear()} Crest App. All rights reserved.</p>
          <p className={styles.legal}>
            Crest App is a product of Crest Proptech Limited, a subsidiary of{" "}
            <a href="http://crestscapeintl.com" target="_blank" rel="noopener noreferrer">Crestscape International Limited</a>.
          </p>
          <a className={styles.privacy} href="/privacy-policy/">Privacy policy</a>
        </div>
      </div>
    </footer>
  );
}
