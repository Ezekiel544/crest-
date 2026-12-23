"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import styles from "./Steps.module.css";

// The three app onboarding screens shown on the phones (files live in /public).
// "pos" decides where each one sits: the centre phone stands straight, the other two lean in.
const PHONES = [
  { src: "/onboarding-sell.webp", alt: "Crest app screen: sell quickly at the best price", pos: "left" },
  { src: "/onboarding-find.webp", alt: "Crest app screen: find your dream home today", pos: "center" },
  { src: "/onboarding-all.webp", alt: "Crest app screen: all-in-one real estate platform", pos: "right" },
] as const;

const ease = [0.22, 1, 0.36, 1] as const;
const VIEW = { once: false, amount: 0.35 } as const;

const fi = (children: ReactNode) => (
  <svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

const STEPS = [
  {
    title: "Create your free account",
    text: "Sign up in a minute with your phone or email. No paperwork and no payment needed to start looking around.",
    icon: fi(<><circle cx="12" cy="8" r="3.8" /><path d="M4.5 20.5c.7-4 3.8-6 7.5-6s6.8 2 7.5 6" /></>),
  },
  {
    title: "Get verified once",
    text: "Confirm who you are one time, so every owner, buyer and guest you meet on Crest is a real, checked person.",
    icon: fi(<><path d="M12 3l7.5 3v5.5c0 4.6-3.1 8.2-7.5 9.5-4.4-1.3-7.5-4.9-7.5-9.5V6L12 3z" /><path d="M8.7 12.2l2.4 2.4 4.3-4.6" /></>),
  },
  {
    title: "Choose what you want to do",
    text: "Rent, buy, sell or book a shortlet. Pick one and Crest takes you straight to the homes that fit.",
    icon: fi(<><circle cx="12" cy="12" r="8.5" /><path d="M15.8 8.2l-2 5.6-5.6 2 2-5.6 5.6-2z" /></>),
  },
  {
    title: "Agree and pay safely",
    text: "Settle the details in chat, then pay inside the app. If a booking is cancelled, getting your refund is easy.",
    icon: fi(<><rect x="2.5" y="5" width="19" height="14" rx="2.5" /><path d="M2.5 10h19" /><path d="M6.5 15h4" /></>),
  },
];

export default function Steps() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(0);
  const words = ["Four", "simple", "steps", "to", "your", "next", "move"];

  return (
    <section className={styles.section} id="how">
      <div className={styles.wrap}>
        <motion.div
          className={styles.visual}
          initial="hidden"
          whileInView="show"
          viewport={VIEW}
        >
          <div className={styles.stage}>
            {PHONES.map((p, i) => (
              <motion.div
                key={p.src}
                className={`${styles.slot} ${styles[p.pos]}`}
                variants={{
                  hidden: reduce ? {} : { opacity: 0, y: 70 },
                  show: { opacity: 1, y: 0, transition: { duration: 1.1, delay: p.pos === "center" ? 0 : 0.18 + i * 0.06, ease } },
                }}
              >
                <div className={styles.phone}>
                  <span className={styles.island} aria-hidden="true" />
                  <img src={p.src} alt={p.alt} draggable={false} />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className={styles.copy}>
          <motion.span
            className={styles.tag}
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEW}
            transition={{ duration: 0.8, ease }}
          >
            How it works
          </motion.span>

          <motion.h2
            className={styles.h2}
            aria-label={words.join(" ")}
            initial="hidden"
            whileInView="show"
            viewport={VIEW}
            variants={{ hidden: {}, show: { transition: { staggerChildren: reduce ? 0 : 0.07 } } }}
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
            Buying, selling, renting or booking a stay, it all starts the same way and stays in one place, with people you can trust.
          </motion.p>

          <div className={styles.list}>
            {STEPS.map((s, i) => {
              const isOpen = open === i;
              return (
                <motion.div
                  key={s.title}
                  className={`${styles.item} ${isOpen ? styles.itemOpen : ""}`}
                  initial={reduce ? false : { opacity: 0, x: 60 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false, amount: 0.4 }}
                  transition={{ duration: 0.85, delay: i * 0.1, ease }}
                >
                  <button
                    type="button"
                    className={styles.head}
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                  >
                    <span className={styles.icon}>{s.icon}</span>
                    <span className={styles.title}>
                      <small>{String(i + 1).padStart(2, "0")}</small>
                      {s.title}
                    </span>
                    <span className={styles.chev} aria-hidden="true">
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        className={styles.bodyWrap}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease }}
                      >
                        <p className={styles.body}>{s.text}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
