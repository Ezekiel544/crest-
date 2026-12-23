"use client";

import { useEffect, useState } from "react";

/** true on phone-sized screens (under 720px wide) */
export default function useMobile() {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const q = window.matchMedia("(max-width: 719px)");
    const on = () => setMobile(q.matches);
    on();
    q.addEventListener("change", on);
    return () => q.removeEventListener("change", on);
  }, []);
  return mobile;
}
