"use client";

import { motion, useReducedMotion } from "framer-motion";
import styles from "./Choose.module.css";

const ease = [0.22, 1, 0.36, 1] as const;
const VIEW = { once: false, amount: 0.3 } as const;

const CARDS = [
  {
    title: "Built for Nigeria",
    text: "Prices in naira, caution fees, check-in times. Crest shows things the way renting and short stays really work in our cities.",
    tilt: 4,
  },
  {
    title: "Less running around",
    text: "See the photos, the price and the details first, so you only travel to the places that are worth the trip.",
    tilt: -4,
  },
  {
    title: "Real help, real people",
    text: "If something is not clear, you can reach our team at support@crestapp.ng and get a proper answer.",
    tilt: 4,
  },
  {
    title: "Made to grow with you",
    text: "Rent today, book a short stay next month, buy or sell later. One Crest account covers every move.",
    tilt: -4,
  },
];

export default function Choose() {
  const reduce = useReducedMotion();
  const words = ["Here", "is", "why", "people", "choose", "us"];

  return (
    <section className={styles.section} id="why-us">
      <div className={styles.wrap}>
        <div className={styles.head}>
          <motion.span
            className={styles.tag}
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEW}
            transition={{ duration: 0.8, ease }}
          >
            Our promise
          </motion.span>

          <motion.h2
            className={styles.h2}
            aria-label={words.join(" ")}
            initial="hidden"
            whileInView="show"
            viewport={{ once: false, amount: 0.4 }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: reduce ? 0 : 0.08 } } }}
          >
            {words.map((w) => (
              <span className={styles.mask} key={w} aria-hidden="true">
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

          <motion.p
            className={styles.lead}
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEW}
            transition={{ duration: 0.9, delay: 0.2, ease }}
          >
            We keep Crest simple, honest and close to how people here actually find a home.
          </motion.p>
        </div>

        <div className={styles.board}>
          {/* the dashed path joining the cards: wide screens zig-zag, phones weave down the middle */}
          <svg className={styles.lines} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path className={styles.pathWide} d="M75 15 C50 15 50 38.4 25 38.4 C50 38.4 50 61.6 75 61.6 C50 61.6 50 84.8 25 84.8" />
            <path className={styles.pathPhone} d="M50 12.5 C96 20 4 30 50 37.5 C96 45 4 55 50 62.5 C96 70 4 80 50 87.5" />
          </svg>

          {CARDS.map((c, i) => (
            <motion.article
              key={c.title}
              className={`${styles.card} ${i % 2 === 0 ? styles.toRight : styles.toLeft}`}
              style={{ gridRow: i + 1 }}
              initial={reduce ? { rotate: c.tilt } : { opacity: 0, y: -70, rotate: c.tilt * 3 }}
              whileInView={{ opacity: 1, y: 0, rotate: c.tilt }}
              viewport={{ once: false, amount: 0.25 }}
              transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 70, damping: 11, mass: 0.9, delay: 0.05 }}
            >
              <span className={styles.hole} aria-hidden="true" />
              <div className={styles.panel}>
                <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.p
          className={styles.note}
          initial={reduce ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEW}
          transition={{ duration: 0.8, ease }}
        >
          Ready when you are.
        </motion.p>
      </div>
    </section>
  );
}
