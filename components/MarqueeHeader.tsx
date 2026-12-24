"use client";

import { motion, useReducedMotion } from "framer-motion";
import styles from "./Marquee.module.css";

const ease = [0.22, 1, 0.36, 1] as const;
const VIEW = { once: false, amount: 0.5 } as const;

export default function MarqueeHeader() {
  const reduce = useReducedMotion();
  const words = ["Everything", "you", "need,", "without", "the", "extra", "cost"];

  return (
    <div className={styles.head}>
      <motion.span
        className={styles.tag}
        initial={reduce ? false : { opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={VIEW}
        transition={{ duration: 0.8, ease }}
      >
        What you get
      </motion.span>

      <motion.h2
        className={styles.h2}
        aria-label={words.join(" ")}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.4 }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: reduce ? 0 : 0.07 } } }}
      >
        {words.map((w, i) => (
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
    </div>
  );
}
