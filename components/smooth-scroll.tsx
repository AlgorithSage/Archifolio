"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

export function SmoothScroll() {
  const lenis = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      lenis.current?.destroy();
      lenis.current = query.matches ? null : new Lenis({ lerp: 0.11, autoRaf: true, anchors: { offset: -96 } });
    };
    apply();
    query.addEventListener("change", apply);
    return () => { query.removeEventListener("change", apply); lenis.current?.destroy(); lenis.current = null; };
  }, []);

  // Drop leftover momentum when the page changes.
  useEffect(() => { lenis.current?.stop(); lenis.current?.start(); }, [pathname]);
  return null;
}
