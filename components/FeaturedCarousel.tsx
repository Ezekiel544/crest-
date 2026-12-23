"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import styles from "./Featured.module.css";

export type FeaturedItem = {
  id: number;
  title: string;
  location: string;
  price: number;
  image: string;
  href: string;
};

const ease = [0.22, 1, 0.36, 1] as const;
const VIEW = { once: false, amount: 0.5 } as const;
const naira = (n: number) => "₦" + n.toLocaleString("en-NG");

const APP = "https://app.crestapp.ng";
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();

// short forms people type for places
const ALIASES: Record<string, string> = {
  ph: "port harcourt",
  vi: "victoria island",
  abj: "abuja",
  lag: "lagos",
  lkk: "lekki",
  ik: "ikeja",
};

// the price counts up when its card comes to the middle
function Price({ value, active, still }: { value: number; active: boolean; still: boolean }) {
  const [shown, setShown] = useState(value);
  useEffect(() => {
    if (still || !active) {
      setShown(value);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const from = value * 0.55;
    const tick = (now: number) => {
      const k = Math.min(1, (now - start) / 900);
      const e = 1 - Math.pow(1 - k, 3);
      setShown(Math.round(from + (value - from) * e));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, value, still]);
  return <>{naira(shown)}</>;
}

export default function FeaturedCarousel({ items: all }: { items: FeaturedItem[] }) {
  const reduce = useReducedMotion();
  const track = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLAnchorElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [query, setQuery] = useState("");
  const [found, setFound] = useState<FeaturedItem[] | null>(null); // results from all of Crest's shortlets
  const [searching, setSearching] = useState(false);

  // the hero search box sends what the visitor typed; we show the shortlets in that place
  useEffect(() => {
    const onSearch = (e: Event) => setQuery(String((e as CustomEvent).detail?.q ?? "").trim());
    window.addEventListener("crest:search", onSearch);
    return () => window.removeEventListener("crest:search", onSearch);
  }, []);

  const searchWords = useMemo(
    () =>
      norm(query)
        .split(" ")
        .filter(Boolean)
        .flatMap((w) => (ALIASES[w] ? ALIASES[w].split(" ") : [w])),
    [query],
  );

  // ask the whole of Crest, not just the shortlets shown here
  useEffect(() => {
    if (query === "") {
      setFound(null);
      setSearching(false);
      return;
    }
    let live = true;
    setSearching(true);
    fetch(`/api/shortlets?q=${encodeURIComponent(searchWords.join(" "))}`)
      .then((r) => r.json())
      .then((d: { ok: boolean; items: FeaturedItem[] }) => {
        if (live) setFound(d.ok ? d.items : null);
      })
      .catch(() => live && setFound(null))
      .finally(() => live && setSearching(false));
    return () => {
      live = false;
    };
  }, [query, searchWords]);

  const matches = useMemo(() => {
    if (found !== null) return found;
    const words = searchWords;
    if (words.length === 0) return all;
    return all.filter((it) => {
      const hay = norm(`${it.location} ${it.title}`);
      const hayWords = hay.split(" ");
      // part of a name is enough: "port" finds Port Harcourt, "lek" finds Lekki
      return words.every((w) => (w.length >= 3 ? hay.includes(w) : hayWords.some((h) => h.startsWith(w))));
    });
  }, [all, query, found, searchWords]);
  const noMatch = query !== "" && matches.length === 0;
  const items = noMatch ? all : matches;

  /* whichever card is closest to the middle is the one in focus */
  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const mid = el.scrollLeft + el.clientWidth / 2;
    let best = 0;
    let bestDist = Infinity;
    cards.current.forEach((c, i) => {
      if (!c) return;
      const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    });
    setActive(best);
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    // start with the middle card in focus, so there are cards on both sides
    const start = cards.current[Math.floor((items.length - 1) / 2)];
    if (start) el.scrollLeft = start.offsetLeft + start.offsetWidth / 2 - el.clientWidth / 2;
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items.length, query, update]);

  const go = (dir: 1 | -1) => {
    const next = Math.max(0, Math.min(items.length - 1, active + dir));
    const el = track.current;
    const c = cards.current[next];
    if (!el || !c) return;
    el.scrollTo({ left: c.offsetLeft + c.offsetWidth / 2 - el.clientWidth / 2, behavior: "smooth" });
  };

  return (
    <section className={styles.section} id="listings">
      <div className={styles.wrap}>
        <div className={styles.head}>
          <div>
            <motion.span
              className={styles.tag}
              initial={reduce ? false : { opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={VIEW}
              transition={{ duration: 0.8, ease }}
            >
              Best choice
            </motion.span>
            <motion.h2
              className={styles.h2}
              initial={reduce ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEW}
              transition={{ duration: 0.9, delay: 0.1, ease }}
            >
              Popular shortlets<span>.</span>
            </motion.h2>
            <p className={styles.sub}>Real apartments listed by owners on Crest. Open one to see all the photos and book.</p>
          </div>
          <div className={styles.arrows}>
            <button onClick={() => go(-1)} disabled={active === 0} aria-label="Previous">
              <svg viewBox="0 0 24 24" width="20" height="20"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            <button onClick={() => go(1)} disabled={active === items.length - 1} aria-label="Next">
              <svg viewBox="0 0 24 24" width="20" height="20"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          </div>
        </div>
      </div>

      {query !== "" && (
        <div className={styles.wrap}>
          <p className={styles.notice}>
            {searching ? (
              <>Searching all shortlets for &ldquo;{query}&rdquo;&hellip;</>
            ) : noMatch && found !== null ? (
              <>
                We could not find any shortlet in &ldquo;{query}&rdquo; right now. Here are some of our popular ones.{" "}
                <button type="button" onClick={() => setQuery("")}>Clear search</button>
              </>
            ) : noMatch ? (
              <>
                None of the shortlets shown here are in &ldquo;{query}&rdquo;. These are only a few of our listings.{" "}
                <a href={`${APP}/search?q=${encodeURIComponent(query)}`} target="_blank" rel="noopener noreferrer">Search all shortlets in the app</a>
              </>
            ) : (
              <>
                Showing {matches.length} {matches.length === 1 ? "shortlet" : "shortlets"} for &ldquo;{query}&rdquo;.{" "}
                <button type="button" onClick={() => setQuery("")}>Show all</button>
              </>
            )}
          </p>
        </div>
      )}

      <motion.div
        className={styles.track}
        ref={track}
        initial={reduce ? false : { opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 1, ease }}
      >
        <span className={styles.pad} aria-hidden="true" />
        {items.map((it, i) => (
          <a
            key={it.id}
            ref={(el) => { cards.current[i] = el; }}
            href={it.href}
            className={`${styles.card} ${i === active ? styles.cardActive : ""}`}
            aria-label={`${it.title}, ${it.location}, ${naira(it.price)} per night`}
          >
            <div className={styles.photo}>
              <Image
                src={it.image}
                alt={it.title}
                fill
                sizes="(max-width: 720px) 74vw, 360px"
                quality={70}
                unoptimized={it.image.startsWith("/featured/")}
                priority={i < 4}
                draggable={false}
              />
            </div>
            <div className={styles.body}>
              <div className={styles.price}>
                <Price value={it.price} active={i === active} still={!!reduce} />
                <small> / night</small>
              </div>
              <h3 className={styles.title}>{it.title}</h3>
              <p className={styles.loc}>
                <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" /></svg>
                {it.location}
              </p>
            </div>
          </a>
        ))}
        <span className={styles.pad} aria-hidden="true" />
      </motion.div>

      <div className={styles.dots} aria-hidden="true">
        {items.map((it, i) => (
          <span key={it.id} className={i === active ? styles.dotOn : ""} />
        ))}
      </div>
    </section>
  );
}
