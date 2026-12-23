"use client";

import { useEffect, useState } from "react";
import styles from "./Preloader.module.css";

const DONE_MESSAGE = "logo:done";
const FADE_MS = 500;
// Safety net: if the animation never reports back, show the site anyway.
const MAX_WAIT_MS = 20000;

/**
 * The same 3D logo animation as the Crest app. It covers the page while the site loads,
 * then fades away. It plays every time the page loads or is refreshed.
 */
export default function Preloader() {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      setLeaving(true);
      window.dispatchEvent(new Event("crest:ready"));
      setTimeout(() => setVisible(false), FADE_MS);
    };
    const onMessage = (e: MessageEvent) => {
      if (e.data === DONE_MESSAGE) finish();
    };
    window.addEventListener("message", onMessage);
    const t = setTimeout(finish, MAX_WAIT_MS);
    return () => {
      window.removeEventListener("message", onMessage);
      clearTimeout(t);
    };
  }, []);

  // keep the page still underneath while the animation plays
  useEffect(() => {
    if (!visible) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = prev;
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div className={`${styles.cover} ${leaving ? styles.leaving : ""}`} aria-hidden="true">
      <iframe className={styles.frame} src="/preloader.html" title="Loading Crest" />
    </div>
  );
}
