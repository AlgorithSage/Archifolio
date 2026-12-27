import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { AlertModes, BarList, MonthChart } from "@/components/charts";
import { PageTitle } from "@/components/ui";
import { profile } from "@/content/profile";
import { progynovaModels, skilltrxGaps } from "@/content/projects";
import { getGithub } from "@/lib/github";

export const metadata: Metadata = { title: "Dashboard", description: "Live GitHub activity and measured results from Archisman Chakraborty's projects." };
export const revalidate = 3600;

const Panel = ({ title, span, children }: { title: string; span: string; children: ReactNode }) => (
  <section className={`box min-w-0 p-6 ${span}`}><h3 className="mb-6 text-xl tracking-tight">{title}</h3>{children}</section>
);

export default async function Dashboard() {
  const gh = await getGithub();
  return (
    <>
      <PageTitle title="Dashboard" lead="What I'm working on now, and how my projects perform when you measure them." />
      <div className="wrap grid gap-24 py-16 md:py-24">
        <section>
          <h2 className="text-4xl md:text-5xl">On GitHub</h2>
          {gh ? (
            <>
              <p className="mt-4 text-mute">Refreshed every hour from <a className="link text-ink" href={profile.links.github}>my public profile</a>.</p>
              <div className="mt-8 grid gap-6 lg:grid-cols-12">
                <Panel title="New projects by month" span="lg:col-span-8"><MonthChart months={gh.months} /></Panel>
                <Panel title="At a glance" span="lg:col-span-4">
                  <dl className="grid gap-6">{[["Public repositories", gh.repos], ["Stars", gh.stars], ["Followers", gh.followers]].map(([k, v]) => <div key={k} className="flex flex-col-reverse"><dt className="text-mute">{k}</dt><dd className="font-display text-5xl font-extrabold tabular-nums">{v}</dd></div>)}</dl>
                </Panel>
                <Panel title="Main language, by number of repositories" span="lg:col-span-6"><BarList data={gh.languages.map((l) => ({ name: l.name, value: l.count }))} /></Panel>
                <Panel title="Recently updated" span="lg:col-span-6">
                  <ul>{gh.recent.map((r) => <li key={r.name} className="border-t border-line py-3 first:border-t-0 first:pt-0"><a className="link break-all" href={r.url}>{r.name}</a><p className="text-sm text-mute">{r.language}, updated {r.pushed}</p></li>)}</ul>
                </Panel>
              </div>
            </>
          ) : (
            <div className="box mt-8 p-6"><p className="text-lg">GitHub isn't answering right now, so there's nothing live to show.</p><a href={profile.links.github} className="btn mt-6">Open my GitHub profile</a></div>
          )}
        </section>
        <section>
          <h2 className="text-4xl md:text-5xl">ProgyNova AI</h2>
          <p className="mt-4 max-w-2xl text-mute">Medicine demand forecasting. Research results from the <Link className="link text-ink" href="/work/progynova-ai">project README</Link>, not live pharmacy data.</p>
          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            <Panel title="Forecast error (MAPE, lower is better)" span="lg:col-span-6"><BarList data={progynovaModels} unit="%" /></Panel>
            <Panel title="Choosing how cautious to be" span="lg:col-span-6"><AlertModes /></Panel>
          </div>
        </section>
        <section>
          <h2 className="text-4xl md:text-5xl">Skilltrx</h2>
          <p className="mt-4 max-w-2xl text-mute">Resume matching. From the <Link className="link text-ink" href="/work/skilltrx">project report</Link>.</p>
          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            <Panel title="Macro F1 (1 is perfect)" span="lg:col-span-5"><BarList max={1} data={[{ name: "Unseen resumes", value: 0.756, highlight: true }, { name: "Unseen jobs", value: 0.635 }]} /></Panel>
            <Panel title="Score gap between groups with matched qualifications" span="lg:col-span-7">
              <dl className="grid gap-6">
                {skilltrxGaps.map((g) => (
                  <div key={g.name}><div className="flex justify-between gap-4"><dt>{g.name}</dt><dd className="font-mono tabular-nums">{g.value > 0 ? "+" : ""}{g.value.toFixed(4)}</dd></div>
                    <div className="relative mt-2 h-4 bg-line" aria-hidden="true"><span className="absolute inset-y-0 left-1/2 w-0.5 bg-ink" /><span className="absolute inset-y-0 w-4 -translate-x-1/2 border-2 border-edge bg-accent" style={{ left: `${50 + g.value * 1000}%` }} /></div></div>
                ))}
              </dl>
              <p className="mt-4 text-sm text-mute">The center line is no gap. The scale runs from -0.05 to +0.05.</p>
            </Panel>
          </div>
        </section>
      </div>
    </>
  );
}
