"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import styles from "./Benefits.module.css";

// The two-phones picture. It lives in /public/phones.png
// share of each picture's height that the phone itself fills (measured), so all six phones show at one size
const PHONE_K = [0.862, 0.851, 0.895, 0.867, 0.893, 0.916];
const PHONES = ["/phones-4.webp", "/phones-6.webp", "/phones-2.webp", "/phones-3.webp", "/phones-5.webp", "/phones-1.webp"];

const ease = [0.22, 1, 0.36, 1] as const;
const VIEW = { once: false, amount: 0.5 } as const;

const icon = (children: ReactNode) => (
  <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

const ficon = (children: ReactNode) => (
  <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

type Item = { title: string; text: string; icon: ReactNode };

const ITEMS: Item[] = [
  {
    title: "Search by location",
    text: "Type a city and see verified homes to rent, with recent and most affordable listings ready on your home screen.",
    icon: ficon(<><path d="M12 21.5s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" /><circle cx="12" cy="10.5" r="2.4" /></>),
  },
  {
    title: "Book a short stay",
    text: "Pick your date, nights and guests, then search places that are free for your stay.",
    icon: ficon(<><rect x="3.5" y="5" width="17" height="15.5" rx="2.6" /><path d="M3.5 10h17M8 3v4M16 3v4" /></>),
  },
  {
    title: "Filter your way",
    text: "Narrow by price, area and type of place until only the right homes are left.",
    icon: ficon(<><path d="M4 7h10M18 7h2M4 17h2M10 17h10" /><circle cx="16" cy="7" r="2.2" /><circle cx="8" cy="17" r="2.2" /></>),
  },
  {
    title: "Message owners",
    text: "Ask questions and agree the details in chat, right inside the app.",
    icon: ficon(<><path d="M4 5.5h16a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5h-8l-5 4v-4H4A1.5 1.5 0 0 1 2.5 16V7A1.5 1.5 0 0 1 4 5.5z" /><path d="M7.5 10h9M7.5 13.5h5" /></>),
  },
  {
    title: "See it before you book",
    text: "Check photos, the price per night, check-in time and caution fee on one clear page.",
    icon: ficon(<><path d="M3.5 11L12 3.5 20.5 11" /><path d="M5.5 9.5V20h13V9.5" /><path d="M10 20v-5.5h4V20" /></>),
  },
  {
    title: "List your property",
    text: "Own a place? Add photos and details in minutes and reach people looking right now.",
    icon: ficon(<><rect x="3.5" y="3.5" width="17" height="17" rx="3" /><path d="M12 8v8M8 12h8" /></>),
  },
];

const N = ITEMS.length;
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

function CardBody({ item, n }: { item: Item; n: number }) {
  return (
    <>
      <span className={styles.icon}>{item.icon}</span>
      <div className={styles.copy}>
        <span className={styles.num}>
          {String(n).padStart(2, "0")} / {String(N).padStart(2, "0")}
        </span>
        <h3>{item.title}</h3>
        <p>{item.text}</p>
      </div>
    </>
  );
}

// One card. t = which card is "in focus" (0 → N-1). d = how far this card is from focus.
// d > 0: waiting below. d = 0: in the middle. d < 0: has moved up and is fading out.
function ScrollCard({ item, i, t }: { item: Item; i: number; t: MotionValue<number> }) {
  const y = useTransform(t, (v) => {
    const d = i - v;
    return `${d * 70}%`;
  });
  const opacity = useTransform(t, (v) => {
    const d = i - v;
    // only the focused card is readable; neighbours are gone before they can overlap
    return clamp(1 - Math.abs(d) * 1.5, 0, 1);
  });
  const scale = useTransform(t, (v) => 1 - clamp(Math.abs(i - v), 0, 1) * 0.06);
  const pe = useTransform(t, (v) => (Math.abs(i - v) < 0.5 ? "auto" : "none"));

  return (
    <motion.article
      className={styles.card}
      style={{ y, opacity, scale, pointerEvents: pe }}
      aria-hidden={undefined}
    >
      <CardBody item={item} n={i + 1} />
    </motion.article>
  );
}

function Header() {
  const reduce = useReducedMotion();
  const words = ["Your", "next", "home,", "a", "few", "taps", "away"];
  return (
    <div className={styles.head}>
      <motion.span
        className={styles.tag}
        initial={reduce ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEW}
        transition={{ duration: 0.8, ease }}
      >
        In the app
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
        transition={{ duration: 0.9, delay: 0.25, ease }}
      >
        Open the app, explore the map, set your filters and talk to owners yourself. Everything you need to find a place is in your pocket.
      </motion.p>
    </div>
  );
}

function Phones({ active = 0 }: { active?: number }) {
  const reduce = useReducedMotion();
  const prev = useRef(active);
  const dir = active >= prev.current ? 1 : -1;
  // fetch every phone picture up front, so none of them pops in while scrolling
  useEffect(() => {
    PHONES.forEach((src) => {
      const img = new Image();
      img.decoding = "async";
      img.src = src;
    });
  }, []);

  useEffect(() => {
    prev.current = active;
  }, [active]);

  return (
    <div className={styles.phonesBox}>
      <motion.div
        className={styles.phones}
        animate={reduce ? undefined : { y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.img
            key={active}
            className={styles.slide}
            src={PHONES[active]}
            style={{ height: `calc(var(--ph) / ${PHONE_K[active]})` }}
            alt="Crest app screen"
            custom={dir}
            draggable={false}
            variants={{
              enter: (d: number) => ({ opacity: 0, x: d * 90, scale: 0.94, rotate: d * 4 }),
              center: { opacity: 1, x: 0, scale: 1, rotate: 0 },
              exit: (d: number) => ({ opacity: 0, x: d * -90, scale: 0.94, rotate: d * -4 }),
            }}
            initial={reduce ? false : "enter"}
            animate="center"
            exit={reduce ? undefined : "exit"}
            transition={{ duration: 0.55, ease }}
          />
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

export default function Benefits() {
  const reduce = useReducedMotion();
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  // a short hold at the start and end so the first and last cards get a moment
  const t = useTransform(scrollYProgress, (p) => {
    const raw = clamp((p - 0.04) / 0.92, 0, 1) * (N - 1);
    // each card holds fully visible for most of its scroll, then switches quickly to the next
    const k = Math.min(Math.floor(raw), N - 2);
    const f = clamp((raw - k - 0.62) / 0.38, 0, 1);
    const s = f * f * (3 - 2 * f);
    return raw >= N - 1 ? N - 1 : k + s;
  });
  const bar = useTransform(t, (v) => v / (N - 1));

  useMotionValueEvent(t, "change", (v) => {
    const next = clamp(Math.round(v), 0, N - 1);
    setActive((a) => (a === next ? a : next));
  });

  // Reduced motion: no pinning, just a normal list.
  if (reduce) {
    return (
      <section className={styles.section} id="features">
        <div className={styles.wrap}>
          <Header />
          <div className={styles.plain}>
            <Phones />
            <div className={styles.plainList}>
              {ITEMS.map((it, i) => (
                <article className={styles.card} key={it.title} style={{ position: "relative" }}>
                  <CardBody item={it} n={i + 1} />
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.section} id="features">
      <div className={styles.wrap}>
        <Header />
      </div>

      <div className={styles.track} ref={track}>
        <div className={styles.sticky}>
          <div className={`${styles.wrap} ${styles.pin}`}>
            <Phones active={active} />

            <div className={styles.right}>
              <div className={styles.cards}>
                {ITEMS.map((it, i) => (
                  <ScrollCard key={it.title} item={it} i={i} t={t} />
                ))}
              </div>

              <div className={styles.progress} aria-hidden="true">
                <div className={styles.dots}>
                  {ITEMS.map((it, i) => (
                    <span key={it.title} className={i === active ? styles.dotOn : styles.dot} />
                  ))}
                </div>
                <div className={styles.bar}>
                  <motion.span className={styles.barFill} style={{ scaleY: bar }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
