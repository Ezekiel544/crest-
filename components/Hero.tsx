"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import styles from "./Hero.module.css";
import { BADGES } from "./badges";

const LOGO =
  "https://crestapp.ng/wp-content/uploads/2026/02/cropped-cropped-cropped-Group_1171275971-removebg-preview.webp";
// Swap this for a property photo any time (put it in /public and use "/your-photo.jpg").
const HERO_IMAGE = "/hero-home-3.webp"; // the app's Home screen
const APP = "https://app.crestapp.ng";

const NAV = [
  { label: "Why Crest", href: "#why" },
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how" },
  { label: "FAQ", href: "#faq" },
  { label: "Login", href: `${APP}/login` },
];



export default function Hero() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  // the heading and the rest of the hero start once the loading animation has gone
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const on = () => setReady(true);
    window.addEventListener("crest:ready", on);
    const t = window.setTimeout(on, 22000);
    return () => {
      window.removeEventListener("crest:ready", on);
      window.clearTimeout(t);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Smooth-scroll to a section on this page. The target is measured after the menu has closed,
  // so the page is never left a little short or past the section.
  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith("#")) return;
    e.preventDefault();
    setOpen(false);
    window.setTimeout(() => {
      const el = document.querySelector(href);
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY;
      if (window.__lenis) window.__lenis.scrollTo(top, { duration: 1.2 });
      else window.scrollTo({ top, behavior: "smooth" });
    }, 60);
  };

  // The search does not leave the site: it scrolls down to the shortlets and filters them.
  const search = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const q = String(new FormData(e.currentTarget).get("q") ?? "").trim();
    window.dispatchEvent(new CustomEvent("crest:search", { detail: { q } }));
    const el = document.querySelector("#listings");
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY;
      if (window.__lenis) window.__lenis.scrollTo(top, { duration: 1.2 });
      else window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const rise = (delay = 0) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 },
          transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  const words = ["Find", "Properties", "Without", "Excess", "Fees"];

  return (
    <section className={styles.hero} id="top">
      <svg className={styles.lines} viewBox="0 0 1440 760" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {Array.from({ length: 14 }).map((_, i) => (
          <path
            key={i}
            className={styles.line}
            d={`M-60 ${40 + i * 7} C 380 ${-40 + i * 9}, 760 ${260 + i * 11}, 1500 ${180 + i * 8}`}
          />
        ))}
      </svg>

      <header className={styles.header}>
        <div className={styles.headerInner}>
          <a href="#top" className={styles.logo} aria-label="Crest home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={LOGO} alt="Crest" />
          </a>
          <nav className={styles.nav} aria-label="Main">
            {NAV.map((n) => (
              <a key={n.label} href={n.href} onClick={(e) => go(e, n.href)}>{n.label}</a>
            ))}
          </nav>
          <a className={styles.btnBlue} href={`${APP}/register`}>Open an account</a>
          <button
            className={styles.burger}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className={open ? styles.x1 : ""} />
            <span className={open ? styles.x2 : ""} />
          </button>
        </div>
      </header>

      <div className={`${styles.sheet} ${open ? styles.sheetOpen : ""}`} aria-hidden={!open}>
        {NAV.map((n) => (
          <a key={n.label} href={n.href} onClick={(e) => go(e, n.href)}>{n.label}</a>
        ))}
        <a className={styles.sheetPrimary} href={`${APP}/register`}>Open an account</a>
      </div>

      <div className={styles.inner}>
        <div className={styles.copy}>
          <h1 className={styles.h1} aria-label={words.join(" ")}>
            {(() => {
              let n = 0;
              return words.map((w) => (
                <span className={styles.wordWrap} key={w} aria-hidden="true">
                  <span className={styles.wordMask}>
                    {w.split("").map((ch, k) => {
                      const idx = n++;
                      return (
                        <motion.span
                          key={k}
                          className={styles.word}
                          initial={reduce ? false : { opacity: 0, filter: "blur(10px)" }}
                          animate={ready || reduce ? { opacity: 1, filter: "blur(0px)" } : { opacity: 0, filter: "blur(10px)" }}
                          transition={{ duration: 0.45, delay: ready ? 0.05 + idx * 0.035 : 0, ease: "easeOut" }}
                        >
                          {ch}
                        </motion.span>
                      );
                    })}
                  </span>
                  {" "}
                </span>
              ));
            })()}
          </h1>

          <motion.p className={styles.sub} {...rise(0.55)}>
            Crest connects renters, landlords and shortlet owners on one secure platform, so you can find, rent, book or list properties without unnecessary fees.
          </motion.p>

          <motion.form className={styles.search} action={`${APP}/search`} method="get" onSubmit={search} {...rise(0.7)}>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
            </svg>
            <input name="q" type="search" placeholder="Search by location…" aria-label="Search by location" autoComplete="off" />
            <button type="submit">Search</button>
          </motion.form>

          <motion.div className={styles.badges} {...rise(0.85)}>
            {BADGES.map((b) => (
              <a key={b.big} className={styles.badge} href={b.href} target="_blank" rel="noopener noreferrer">
                {b.icon}
                <span>
                  <small>{b.small}</small>
                  <strong>{b.big}</strong>
                </span>
              </a>
            ))}
          </motion.div>
        </div>

        <motion.div
          className={styles.visual}
          initial={reduce ? false : { opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className={styles.arch}>
            <div className={styles.device}>
              <span className={styles.island} aria-hidden="true" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={HERO_IMAGE} alt="The Crest app Home screen: search, shortlets, saved homes and the latest listings" width={700} height={1515} fetchPriority="high" decoding="async" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
