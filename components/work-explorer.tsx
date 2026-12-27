"use client";

import { AnimatePresence, motion, MotionConfig } from "motion/react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { domains, type Domain, projects } from "@/content/projects";
import { Media } from "./ui";

const views = ["grid", "list", "timeline"] as const;
type View = (typeof views)[number];

export function WorkExplorer({ images }: { images: Record<string, string | null> }) {
  const [view, setView] = useState<View>("grid");
  const [domain, setDomain] = useState<Domain | null>(null);

  // Read the address after load, so the page itself stays static and works without JavaScript.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const v = views.find((x) => x === q.get("view"));
    const d = domains.find((x) => x === q.get("domain"));
    if (v) setView(v);
    if (d) setDomain(d);
  }, []);

  const update = (v: View, d: Domain | null) => {
    setView(v); setDomain(d);
    const q = new URLSearchParams();
    if (v !== "grid") q.set("view", v);
    if (d) q.set("domain", d);
    window.history.replaceState(null, "", q.size ? `?${q}` : window.location.pathname);
  };

  const shown = projects.filter((p) => !domain || p.domains.includes(domain));
  const ordered = view === "timeline" ? [...shown].sort((a, b) => b.date.localeCompare(a.date)) : shown;
  const enter = { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0 }, transition: { duration: 0.2 } };

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex flex-wrap justify-between gap-6">
        <div role="group" aria-label="Filter by topic" className="flex flex-wrap gap-2">
          <button type="button" className="btn px-4" aria-pressed={!domain} onClick={() => update(view, null)}>All</button>
          {domains.map((d) => <button type="button" key={d} className="btn px-4" aria-pressed={domain === d} onClick={() => update(view, d)}>{d}</button>)}
        </div>
        <div role="group" aria-label="Choose a view" className="flex flex-wrap gap-2">
          {views.map((v) => <button type="button" key={v} className="btn px-4 capitalize" aria-pressed={view === v} onClick={() => update(v, domain)}>{v}</button>)}
        </div>
      </div>
      <p className="mt-6 text-mute" aria-live="polite">{shown.length} {shown.length === 1 ? "project" : "projects"}</p>

      <AnimatePresence mode="wait" initial={false}>
        {view === "grid" && (
          <motion.ul key="grid" {...enter} className="mt-6 grid gap-6 md:grid-cols-6">
            {ordered.map((p, i) => (
              <li key={p.slug} className={i % 5 < 2 ? "md:col-span-3" : "md:col-span-3 lg:col-span-2"}>
                <Link href={`/work/${p.slug}`} className="group box flex h-full flex-col">
                  <Media src={images[p.slug] ?? null} file={`public/images/projects/${p.slug}.jpg`} alt="" className="aspect-video border-0! border-b-2!" sizes="(min-width: 768px) 600px, 100vw" />
                  <span className="flex grow flex-col p-6">
                    <span className="label">{p.domains.join(", ")}</span>
                    <strong className="mt-3 self-start font-display text-3xl font-extrabold group-hover:bg-accent group-hover:text-on-accent">{p.name}</strong>
                    <span className="mt-2 text-mute">{p.tagline}</span>
                  </span>
                </Link>
              </li>
            ))}
          </motion.ul>
        )}
        {view === "list" && (
          <motion.ul key="list" {...enter} className="mt-6 border-t-2 border-edge">
            {ordered.map((p) => (
              <li key={p.slug} className="border-b-2 border-edge">
                <Link href={`/work/${p.slug}`} className="grid gap-2 py-6 hover:bg-accent hover:text-on-accent md:grid-cols-12 md:items-baseline md:gap-6 md:px-4">
                  <strong className="font-display text-2xl font-extrabold md:col-span-3">{p.name}</strong>
                  <span className="md:col-span-5">{p.tagline}</span>
                  <span className="md:col-span-2">{p.headline.value} {p.headline.label}</span>
                  <span className="md:col-span-2 md:text-right">{p.when}</span>
                </Link>
              </li>
            ))}
          </motion.ul>
        )}
        {view === "timeline" && (
          <motion.ol key="timeline" {...enter} className="mt-6 border-l-4 border-edge">
            {ordered.map((p) => (
              <li key={p.slug} className="relative pb-12 pl-8 last:pb-0">
                <span className="absolute top-1 -left-3 size-5 border-2 border-edge bg-accent" aria-hidden="true" />
                <p className="label">{p.when}</p>
                <Link href={`/work/${p.slug}`} className="mt-2 inline-block font-display text-3xl font-extrabold hover:bg-accent hover:text-on-accent">{p.name}</Link>
                <p className="mt-2 max-w-xl text-mute">{p.tagline}</p>
              </li>
            ))}
          </motion.ol>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
