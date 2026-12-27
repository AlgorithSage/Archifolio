import type { Metadata } from "next";
import { PageTitle } from "@/components/ui";
import { research } from "@/content/projects";

export const metadata: Metadata = { title: "Research", description: "Research in progress on AI safety measurement and healthcare forecasting." };

export default function Research() {
  return (
    <>
      <PageTitle title="Research" lead="I like questions where the usual measurement turns out to be wrong. Both papers are still being written." />
      <div className="wrap grid gap-8 py-16 md:py-24">
        {research.map((r) => (
          <article key={r.title} className="box grid gap-8 p-6 md:p-8 lg:grid-cols-3">
            <div><p className="inline-block border-2 border-edge bg-accent px-3 py-1 font-semibold text-on-accent">{r.status}</p><p className="mt-4 text-mute">{r.kind}</p></div>
            <div className="lg:col-span-2"><h2 className="text-3xl md:text-4xl">{r.title}</h2><p className="mt-4 max-w-2xl text-lg">{r.text}</p><a className="btn mt-8" href={r.repo}>View the code</a></div>
          </article>
        ))}
      </div>
    </>
  );
}
