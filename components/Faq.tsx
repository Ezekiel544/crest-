"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import styles from "./Faq.module.css";

const ease = [0.22, 1, 0.36, 1] as const;
const VIEW = { once: false, amount: 0.3 } as const;

const QUESTIONS = [
  {
    q: "What is Crest?",
    a: "Crest is an app and website where you can find homes to rent or buy, book shortlets, message owners, and list your own property, all in one place.",
  },
  {
    q: "Is Crest free to use?",
    a: "Yes. Downloading Crest and creating your account costs nothing. Before you book or pay for anything, you can see exactly what you will pay.",
  },
  {
    q: "How do I book a shortlet?",
    a: "Pick your date, number of nights and guests, then search for places that are free. Open one to see the photos, the price per night, check-in time and caution fee, then book your stay.",
  },
  {
    q: "How do I list my property?",
    a: "Create your account, tap List in the app, choose whether it is a property for rent or a shortlet, then add your photos and details. Every listing is reviewed before it goes live.",
  },
  {
    q: "Is it safe to pay on Crest?",
    a: "Yes. You pay inside the app through trusted payment partners, and every payment is recorded for you. If you ever need help, write to us at support@crestapp.ng.",
  },
];

function Chevron() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

export default function Faq() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState<number | null>(0);
  const words = ["Frequently", "asked", "questions"];

  return (
    <section className={styles.section} id="faq">
      <div className={styles.wrap}>
        <div className={styles.head}>
          <motion.span
            className={styles.tag}
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEW}
            transition={{ duration: 0.8, ease }}
          >
            FAQ
          </motion.span>

          <motion.h2
            className={styles.h2}
            aria-label={words.join(" ")}
            initial="hidden"
            whileInView="show"
            viewport={{ once: false, amount: 0.4 }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: reduce ? 0 : 0.09 } } }}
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
        </div>

        <motion.div
          className={styles.list}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.15 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: reduce ? 0 : 0.09 } } }}
        >
          {QUESTIONS.map((it, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={it.q}
                className={`${styles.item} ${isOpen ? styles.itemOpen : ""}`}
                variants={{
                  hidden: reduce ? {} : { opacity: 0, y: 30 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
                }}
              >
                <button
                  type="button"
                  className={styles.q}
                  aria-expanded={isOpen}
                  aria-controls={`faq-a-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  <span>{it.q}</span>
                  <span className={styles.chev} data-open={isOpen}>
                    <Chevron />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-a-${i}`}
                      className={styles.aWrap}
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduce ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease }}
                    >
                      <p className={styles.a}>{it.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
