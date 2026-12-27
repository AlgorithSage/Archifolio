import type { Metadata } from "next";
import { Media, PageTitle, Wipe } from "@/components/ui";
import { awards, certifications, community, education, experience, profile, type Role } from "@/content/profile";
import { findImage, findResume } from "@/lib/media";

export const metadata: Metadata = { title: "About", description: `Experience, education and awards of ${profile.name}.` };

const Roles = ({ items }: { items: Role[] }) => (
  <ol>{items.map((r) => (
    <li key={r.org} className="grid gap-3 border-t-2 border-edge py-8 md:grid-cols-4 md:gap-6">
      <p className="label pt-1">{r.from && (r.from === r.to ? r.from : `${r.from} to ${r.to}`)}</p>
      <div className="md:col-span-3"><h3 className="text-2xl">{r.org}</h3><p className="mt-1 font-semibold">{r.title}</p><p className="mt-3 max-w-2xl text-mute">{r.text}</p></div>
    </li>))}</ol>
);

export default function About() {
  const resume = findResume();
  return (
    <>
      <PageTitle title="About" lead="I'm a computer science student in Kolkata who would rather ship something than talk about it." />
      <section className="wrap grid gap-12 py-16 md:py-24 lg:grid-cols-12">
        <Media src={findImage("about")} file="public/images/about.jpg" alt={`${profile.name} at work`} className="aspect-square lg:col-span-5" sizes="(min-width: 1024px) 500px, 100vw" priority />
        <div className="grid content-center gap-6 text-xl leading-relaxed lg:col-span-6 lg:col-start-7">
          <p>I work across the whole product: training the model, building the API and designing the screen people use.</p>
          <p>That has meant a health app with 650+ users, an agent that drives your browser, and a system that warns pharmacies about shortages before they happen.</p>
          <p>I also lead AlgoZenith Studio, a student research and development team.</p>
          {resume && <a href={resume} download className="btn btn-primary justify-self-start text-base">Download resume</a>}
        </div>
      </section>
      <section className="wrap pb-16 md:pb-24"><h2 className="h-poster mb-12"><Wipe>Experience</Wipe></h2><Roles items={experience} /></section>
      <section className="band-ink band"><div className="wrap">
        <h2 className="h-poster mb-12"><Wipe>Awards</Wipe></h2>
        <ul className="grid gap-6 md:grid-cols-3">{awards.map((a) => <li key={a.title} className="rise box p-6"><h3 className="text-2xl">{a.title}</h3><p className="mt-3 text-mute">{a.detail}</p></li>)}</ul>
      </div></section>
      <section className="wrap band"><h2 className="h-poster mb-12"><Wipe>Community</Wipe></h2><Roles items={community} /></section>
      <section className="band-yellow band border-t-2 border-edge"><div className="wrap grid gap-16 lg:grid-cols-2">
        <div><h2 className="mb-8 text-4xl">Education</h2><ul>{education.map((e) => <li key={e.school} className="border-t-2 border-edge py-6"><h3 className="text-xl">{e.school}</h3><p className="mt-2">{e.detail}</p>{e.when && <p className="mt-1 text-mute">{e.when}, {e.note}</p>}</li>)}</ul></div>
        <div><h2 className="mb-8 text-4xl">Certifications</h2><ul>{certifications.map((c) => <li key={c} className="border-t-2 border-edge py-4 text-lg">{c}</li>)}</ul></div>
      </div></section>
    </>
  );
}
