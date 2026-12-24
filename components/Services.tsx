"use client";

import { motion, useReducedMotion } from "framer-motion";
import styles from "./Services.module.css";

const ITEMS = [
  {
    n: "01",
    title: "No Hidden Fees",
    text: "You see what you pay before you commit, so there are no surprise charges waiting at the end.",
  },
  {
    n: "02",
    title: "Direct Connections",
    text: "Message landlords, shortlet owners, developers and property owners directly.",
  },
  {
    n: "03",
    title: "Verified Listings",
    text: "Listings and owners go through checks, so you can browse homes and rentals with more confidence.",
  },
  // Hidden for now. Remove the "//" at the start of these lines to bring them back.
  // {
  //   n: "04",
  //   title: "Secure Payments",
  //   text: "Pay safely inside the app through trusted payment partners, and keep a clear record of every payment.",
  // },
  // {
  //   n: "05",
  //   title: "Clear Records",
  //   text: "Offers, bookings and payments all stay in one place that you can look back on whenever you need to.",
  // },
  // {
  //   n: "06",
  //   title: "Compliance Checks",
  //   text: "Crest is built to meet Nigerian data-protection rules, so your personal information is handled with care.",
  // },
];

const ease = [0.22, 1, 0.36, 1] as const;

/* Re-plays every time the row scrolls back into view */
const VIEW = { once: false, amount: 0.55 } as const;

function Row({ n, title, text }: { n: string; title: string; text: string }) {
  const reduce = useReducedMotion();
  const slide = (x: number, delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, x },
          whileInView: { opacity: 1, x: 0 },
          viewport: VIEW,
          transition: { duration: 0.9, delay, ease },
        };

  return (
    <li className={styles.row}>
      <motion.span
        className={styles.line}
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={VIEW}
        transition={{ duration: 1.1, ease }}
        aria-hidden="true"
      />
      <div className={styles.rowInner}>
        <motion.span className={styles.num} {...slide(-70, 0.05)}>{n}</motion.span>
        <motion.h3 className={styles.title} {...slide(-50, 0.18)}>{title}</motion.h3>
        <motion.p className={styles.text} {...slide(-40, 0.3)}>{text}</motion.p>
      </div>
    </li>
  );
}

export default function Services() {
  const reduce = useReducedMotion();
  const heading = ["Housing", "costs", "are", "high", "enough", "already"];

  return (
    <section className={styles.section} id="why">
      <div className={styles.wrap}>
        <motion.span
          className={styles.tag}
          initial={reduce ? false : { opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={VIEW}
          transition={{ duration: 0.8, ease }}
        >
          Why Crest
        </motion.span>

        {/* the heading itself is watched (not the clipped words), so it always plays */}
        <motion.h2
          className={styles.h2}
          aria-label={heading.join(" ")}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.4 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: reduce ? 0 : 0.07 } } }}
        >
          {heading.map((w, i) => (
            <span className={styles.mask} key={w + i} aria-hidden="true">
              <motion.span
                className={styles.word}
                variants={{
                  hidden: reduce ? { y: 0 } : { y: "110%" },
                  show: { y: 0, transition: { duration: 0.85, ease } },
                }}
              >
                {w}
              </motion.span>
            </span>
          ))}
        </motion.h2>

        <ul className={styles.list}>
          {ITEMS.map((it) => (
            <Row key={it.n} {...it} />
          ))}
          <li className={styles.endLine} aria-hidden="true">
            <motion.span
              className={styles.line}
              initial={reduce ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={VIEW}
              transition={{ duration: 1.1, ease }}
            />
          </li>
        </ul>
      </div>
    </section>
  );
}
