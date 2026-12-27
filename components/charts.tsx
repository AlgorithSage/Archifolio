"use client";

import { useState } from "react";
import { alertModes } from "@/content/projects";

type Bar = { name: string; value: number; highlight?: boolean };

/** One measure across named items. Every value is printed, so nothing depends on color. */
export function BarList({ data, unit = "", max }: { data: Bar[]; unit?: string; max?: number }) {
  const top = max ?? Math.max(...data.map((d) => d.value), 1);
  return (
    <dl className="grid gap-4">
      {data.map((d) => (
        <div key={d.name}>
          <div className="flex justify-between gap-4"><dt className={d.highlight ? "font-bold" : ""}>{d.name}</dt><dd className="font-mono tabular-nums">{d.value}{unit}</dd></div>
          <div className="mt-1 h-4 bg-line" aria-hidden="true"><div className={`h-full ${d.highlight ? "border-2 border-edge bg-accent" : "bg-ink"}`} style={{ width: `${(d.value / top) * 100}%` }} /></div>
        </div>
      ))}
    </dl>
  );
}

const monthLabel = (month: string, year = false) => new Date(`${month}-01T00:00:00Z`).toLocaleDateString("en-GB", { month: "short", year: year ? "numeric" : undefined, timeZone: "UTC" });

export function MonthChart({ months }: { months: { month: string; count: number }[] }) {
  const [hover, setHover] = useState<number | null>(null);
  const max = Math.max(...months.map((m) => m.count), 1);
  const total = months.reduce((n, m) => n + m.count, 0);
  const picked = hover === null ? undefined : months[hover];
  return (
    <figure>
      <figcaption className="min-h-12 text-mute">{picked ? `${monthLabel(picked.month, true)}: ${picked.count} started` : `${total} public projects started in the last 12 months.`}</figcaption>
      <div className="mt-4 flex border-b-2 border-edge" onPointerLeave={() => setHover(null)} aria-hidden="true">
        {months.map((m, i) => (
          <div key={m.month} onPointerEnter={() => setHover(i)} className="flex h-48 flex-1 flex-col justify-end px-1 text-center text-sm">
            {m.count > 0 && <span className="tabular-nums">{m.count}</span>}
            <div className={hover === i ? "border-2 border-b-0 border-edge bg-accent" : "bg-ink"} style={{ height: `${(m.count / max) * 85}%` }} />
          </div>
        ))}
      </div>
      <div className="mt-2 flex text-center text-xs text-mute" aria-hidden="true">{months.map((m) => <span key={m.month} className="flex-1">{monthLabel(m.month)}</span>)}</div>
      <table className="sr-only"><caption>Public projects started per month</caption><tbody>{months.map((m) => <tr key={m.month}><th scope="row">{monthLabel(m.month, true)}</th><td>{m.count}</td></tr>)}</tbody></table>
    </figure>
  );
}

export function AlertModes() {
  const [i, setI] = useState(2);
  const m = alertModes[i]!;
  return (
    <div>
      <div role="group" aria-label="Alert mode" className="flex flex-wrap gap-2">
        {alertModes.map((a, n) => <button type="button" key={a.name} className="btn px-4" aria-pressed={i === n} onClick={() => setI(n)}>{a.name}</button>)}
      </div>
      <div aria-live="polite">
        <p className="mt-6">{m.note}</p>
        <div className="mt-4 grid grid-cols-12 gap-1" aria-hidden="true">
          {Array.from({ length: 48 }, (_, n) => <span key={n} className={`aspect-square border-2 ${n < m.caught ? "border-edge bg-accent" : "border-signal"}`} />)}
        </div>
        <dl className="mt-4 grid grid-cols-3 gap-4">
          {[["Caught", m.caught], ["Missed", m.missed], ["False alarms", m.falseAlarms]].map(([k, v]) => <div key={k} className="flex flex-col-reverse"><dt className="text-sm text-mute">{k}</dt><dd className="font-display text-3xl font-extrabold tabular-nums">{v}</dd></div>)}
        </dl>
      </div>
      <p className="mt-4 text-sm text-mute">Each square is one of the 48 stockouts in the test set. Outlined squares were missed.</p>
    </div>
  );
}
