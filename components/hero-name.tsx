"use client";

import { animate, motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { useEffect, useRef } from "react";

const BOX_W = 24;
const BOX_H = 56;
const spring = { stiffness: 220, damping: 30 };

/** The name, with a color box that inverts the letters it passes over. It sweeps once, then follows the pointer. */
export function HeroName({ first, last }: { first: string; last: string }) {
  const reduced = useReducedMotion();
  const touched = useRef(false);
  const x = useMotionValue(76);
  const y = useMotionValue(0);
  const sx = useSpring(x, spring);
  const sy = useSpring(y, spring);
  const right = useTransform(sx, (v) => 100 - BOX_W - v);
  const bottom = useTransform(sy, (v) => 100 - BOX_H - v);
  const clipPath = useMotionTemplate`inset(${sy}% ${right}% ${bottom}% ${sx}%)`;

  useEffect(() => {
    if (reduced) return;
    const runs = [animate(x, [0, 76, 38], { duration: 2.4, ease: "easeInOut" }), animate(y, [0, 0, 44], { duration: 2.4, ease: "easeInOut" })];
    const stop = () => { if (touched.current) runs.forEach((r) => r.stop()); };
    window.addEventListener("pointermove", stop);
    return () => { window.removeEventListener("pointermove", stop); runs.forEach((r) => r.stop()); };
  }, [reduced, x, y]);

  const lines = <><span className="block">{first}</span><span className="block">{last}</span></>;
  const type = "py-2 font-display font-extrabold uppercase text-[length:min(12.6vw,10.6rem)] leading-[0.86] tracking-[-0.055em]";
  return (
    <div
      className="relative"
      onPointerMove={(e) => {
        if (reduced || e.pointerType === "touch") return;
        touched.current = true;
        const r = e.currentTarget.getBoundingClientRect();
        x.set(Math.min(100 - BOX_W, Math.max(0, ((e.clientX - r.left) / r.width) * 100 - BOX_W / 2)));
        y.set(Math.min(100 - BOX_H, Math.max(0, ((e.clientY - r.top) / r.height) * 100 - BOX_H / 2)));
      }}
    >
      <h1 className={type} aria-label={`${first} ${last}`}><span aria-hidden="true">{lines}</span></h1>
      <motion.div aria-hidden="true" style={{ clipPath }} className={`pointer-events-none absolute inset-0 z-10 bg-(--lens) text-(--lens-text) ${type}`}>
        {lines}
      </motion.div>
    </div>
  );
}
