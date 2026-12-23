"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import useMobile from "./useMobile";
import styles from "./Owners.module.css";

// Photo inside the arch. To use your own, drop it in /public and change this, e.g. "/arch.jpg"
const PHOTO = "/crest-hand.webp";

const ease = [0.22, 1, 0.36, 1] as const;

const fi = (children: ReactNode) => (
  <svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

const play = (
  <svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true">
    <path d="M4 2.8v18.4L14.2 12z" fill="#00d7fe" />
    <path d="M4 2.8L16.6 9.6 14.2 12z" fill="#00f076" />
    <path d="M4 21.2L16.6 14.4 14.2 12z" fill="#ff3a44" />
    <path d="M16.6 9.6l3.6 2.4-3.6 2.4-2.4-2.4z" fill="#ffd400" />
  </svg>
);
const phone = (
  <svg viewBox="0 0 24 24" width="30" height="30" fill="#fff" aria-hidden="true">
    <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
  </svg>
);
const globe = (
  <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18" />
    <ellipse cx="12" cy="12" rx="4" ry="9" />
  </svg>
);

const mail = (
  <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
    <path d="M3 7l9 6.5L21 7" />
  </svg>
);

const BADGES = [
  { small: "Download on the", big: "App Store", href: "https://apps.apple.com/app/id6829081211", glyph: phone },
  { small: "GET IT ON", big: "Google Play", href: "https://play.google.com/store/apps/details?id=com.techmogol.crestapp", glyph: play },
  { small: "Open the", big: "Web App", href: "https://app.crestapp.ng", glyph: globe },
  { small: "Need help? Email", big: "Support", href: "mailto:support@crestapp.ng", glyph: mail },
];

export default function Owners() {
  const reduceMotion = useReducedMotion();
  // on phones the sections just appear: no sliding or fading in
  const mobile = useMobile();
  const reduce = reduceMotion || mobile;
  const words = ["Crest,", "wherever", "you", "are"];

  return (
    <section key={mobile ? "phone" : "wide"} className={styles.section} id="app">
      <motion.div
        className={styles.wrap}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.3 }}
      >
        <motion.div
          className={styles.visual}
          variants={{
            hidden: reduce ? {} : { opacity: 0, x: 90 },
            show: { opacity: 1, x: 0, transition: { duration: 1.5, delay: 0.9, ease } },
          }}
        >
          <div className={styles.ring}>
            <div className={styles.arch}>
              <img
                src={PHOTO}
                width={900}
                height={1210}
                loading="lazy"
                decoding="async"
                alt="A hand holding a phone showing the Crest app on the App Store"
              />
            </div>
          </div>
        </motion.div>

        <motion.div
          className={styles.copy}
          variants={{
            hidden: reduce ? {} : { opacity: 0, x: -90 },
            show: { opacity: 1, x: 0, transition: { duration: 1.5, ease } },
          }}
        >
          <span className={styles.tag}>Get the app</span>

          <h2 className={styles.h2}>
            {words.join(" ")}
          </h2>

          <p className={styles.lead}>
            Search homes, message owners and pay inside one app. Download it on your phone, or use Crest on the web with the same account.
          </p>

          <div className={styles.badges}>
            {BADGES.map((b) => (
              <a
                key={b.big}
                href={b.href}
                {...(b.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className={styles.badge}
              >
                <span className={styles.glyph}>{b.glyph}</span>
                <span className={styles.badgeText}>
                  <small>{b.small}</small>
                  <strong>{b.big}</strong>
                </span>
              </a>
            ))}
          </div>

          <p className={styles.note}>Free to download. Use the same account on your phone and on the web.</p>
        </motion.div>
      </motion.div>
    </section>
  );
}
