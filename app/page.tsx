import Link from "next/link";
import type { CSSProperties } from "react";
import { HeroName } from "@/components/hero-name";
import { Media, Wipe } from "@/components/ui";
import { experience, profile, proof, skills } from "@/content/profile";
import { projects } from "@/content/projects";
import { findImage, findResume } from "@/lib/media";
import { siteUrl } from "@/lib/site";

const vars = (v: Record<string, string | number>) => v as CSSProperties;
const bands = ["band-page", "band-yellow", "band-ink"] as const;

export default function Home() {
  const resume = findResume();
  const person = {
    "@context": "https://schema.org", "@type": "Person", name: profile.name, jobTitle: profile.role, url: siteUrl,
    sameAs: Object.values(profile.links), alumniOf: "Institute of Engineering & Management, Kolkata",
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />

      <section className="overflow-clip border-b-2 border-edge">
        <div className="wrap pt-24 pb-12">
          <HeroName first={profile.firstName} last={profile.lastName} />
          <div className="mt-8 grid items-start gap-8 lg:grid-cols-12 lg:gap-6">
            <div className="lg:col-span-7">
              <p className="font-display text-2xl leading-tight font-bold md:text-4xl">{profile.role}</p>
              <p className="mt-4 max-w-xl text-lg text-mute">{profile.intro}</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/work" className="btn btn-primary">See my work</Link>
                {resume ? <a href={resume} download className="btn">Download resume</a> : <Link href="/contact" className="btn">Contact me</Link>}
              </div>
            </div>
            <div className="hero-drift relative lg:col-span-4 lg:col-start-9" style={vars({ "--drift": "6rem" })}>
              <div className="absolute inset-0 z-0 translate-x-3 translate-y-3 bg-ink" aria-hidden="true" />
              <Media src={findImage("portrait")} file="public/images/portrait.jpg" alt={`Portrait of ${profile.name}`} className="z-10 aspect-square" sizes="(min-width: 1024px) 400px, 100vw" priority />
            </div>
          </div>
        </div>
      </section>

      <section className="band-ink" aria-label="Highlights">
        <dl className="wrap grid gap-8 py-16 sm:grid-cols-2 lg:grid-cols-4">
          {proof.map((p) => (
            <div key={p.value} className="rise flex flex-col-reverse justify-end gap-2 border-l-4 border-accent pl-4">
              <dt className="text-mute">{p.label}</dt>
              <dd className="font-display text-5xl font-extrabold tracking-tight">{p.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="h-poster"><Wipe>Selected work</Wipe></h2>
            <Link href="/work" className="btn">All project views</Link>
          </div>
          <ol className="stack mt-12 grid gap-8">
            {projects.map((p, i) => (
              <li key={p.slug} style={vars({ "--i": i })}>
                <article className={`${bands[i % 3]} grid border-2 border-edge lg:min-h-[30rem] lg:grid-cols-2`}>
                  <div className="flex flex-col gap-8 p-6 md:p-8">
                    <div>
                      <h3 className="text-4xl md:text-6xl">{p.name}</h3>
                      <p className="mt-4 max-w-md text-xl leading-snug">{p.tagline}</p>
                    </div>
                    <p className="mt-auto"><strong className="block font-display text-5xl font-extrabold tracking-tight">{p.headline.value}</strong><span className="text-mute">{p.headline.label}</span></p>
                    <Link href={`/work/${p.slug}`} className="btn self-start">Read the {p.name} story</Link>
                  </div>
                  <div className="relative min-h-64 overflow-hidden border-t-2 border-edge lg:border-t-0 lg:border-l-2">
                    <Media src={findImage(`projects/${p.slug}`)} file={`public/images/projects/${p.slug}.jpg`} alt={`${p.name} interface`} className="absolute! inset-0 border-0!" sizes="(min-width: 1024px) 600px, 100vw" />
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band-yellow relative overflow-clip border-y-2 border-edge">
        <div className="drift absolute z-0 top-1/4 right-[6%] hidden size-32 bg-ink lg:block" style={vars({ "--drift": "12rem" })} aria-hidden="true" />
        <div className="drift absolute z-0 right-[14%] bottom-1/4 hidden size-16 bg-surface lg:block" style={vars({ "--drift": "-8rem" })} aria-hidden="true" />
        <div className="wrap relative z-10 py-24 md:py-48">
          <p className="fill max-w-5xl font-display text-4xl leading-[1.02] font-extrabold tracking-tight md:text-7xl">
            {profile.statement.split(" ").map((w, i) => <span key={i} style={vars({ "--i": i })}>{w} </span>)}
          </p>
        </div>
      </section>

      <section className="band overflow-clip">
        <div className="wrap">
          <h2 className="h-poster"><Wipe>What I work with</Wipe></h2>
          <dl className="mt-12 border-t-2 border-edge">
            {skills.map((s) => (
              <div key={s.group} className="grid gap-2 border-b-2 border-edge py-6 md:grid-cols-3">
                <dt className="font-display text-xl font-bold">{s.group}</dt>
                <dd className="text-lg text-mute md:col-span-2">{s.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="band-ink band overflow-clip">
        <p className="slide-x font-display text-[length:14vw] leading-none font-extrabold tracking-tighter whitespace-nowrap text-accent" aria-hidden="true">Adorini, IEEE EMBS, IEM</p>
        <div className="wrap mt-8 grid gap-12 lg:grid-cols-3">
          <div>
            <h2 className="text-4xl md:text-5xl"><Wipe>Where I've worked</Wipe></h2>
            <Link href="/about" className="btn mt-8">Full background</Link>
          </div>
          <ol className="lg:col-span-2">
            {experience.slice(0, 3).map((r) => (
              <li key={r.org} className="border-t-2 border-edge py-6">
                <p className="label">{r.from} to {r.to}</p>
                <h3 className="mt-3 text-2xl">{r.org}</h3>
                <p className="mt-2 text-mute">{r.title}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band-yellow band border-t-2 border-edge">
        <div className="wrap">
          <h2 className="h-poster"><Wipe>Build something with me</Wipe></h2>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <Link href="/contact" className="btn btn-primary">Send a message</Link>
            <a href={`mailto:${profile.email}`} className="link break-all">{profile.email}</a>
          </div>
        </div>
      </section>
    </>
  );
}
