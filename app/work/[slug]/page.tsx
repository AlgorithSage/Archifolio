import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Media, Wipe } from "@/components/ui";
import { getProject, projects } from "@/content/projects";
import { findImage } from "@/lib/media";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? { title: p.name, description: p.tagline } : {};
}

export default async function CaseStudy({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const next = projects[(projects.indexOf(p) + 1) % projects.length]!;
  const facts = [["Role", p.role], ["When", p.when], ["Topic", p.domains.join(", ")], ["Built with", p.stack.join(", ")]] as const;

  return (
    <article>
      <div className="grid lg:grid-cols-12">
        <aside className="band-yellow border-b-2 border-edge lg:col-span-5 lg:border-r-2 lg:border-b-0">
          <div className="px-4 pt-32 pb-12 md:px-8 lg:sticky lg:top-0">
            <h1 className="text-5xl xl:text-7xl">{p.name}</h1>
            <p className="mt-4 text-xl leading-snug">{p.tagline}</p>
            <dl className="mt-8">
              {facts.map(([k, v]) => (
                <div key={k} className="grid grid-cols-3 gap-4 border-t border-line py-3"><dt className="label pt-1">{k}</dt><dd className="col-span-2">{v}</dd></div>
              ))}
            </dl>
            <div className="mt-6 flex flex-wrap gap-4">
              {p.demo && <a href={p.demo} className="btn btn-primary">Open the live site</a>}
              <a href={p.repo} className="btn">View the code</a>
            </div>
          </div>
        </aside>
        <div className="flex flex-col gap-16 px-4 py-16 md:px-8 lg:col-span-7 lg:pt-32 lg:pb-24 xl:px-16">
          <Media src={findImage(`projects/${p.slug}`)} file={`public/images/projects/${p.slug}.jpg`} alt={`${p.name} interface`} className="aspect-video" sizes="(min-width: 1024px) 58vw, 100vw" priority />
          <section><h2 className="text-3xl md:text-4xl"><Wipe>The problem</Wipe></h2><p className="mt-4 max-w-2xl text-xl leading-relaxed">{p.problem}</p></section>
          <section>
            <h2 className="text-3xl md:text-4xl"><Wipe>What I built</Wipe></h2>
            <ul className="mt-6 grid max-w-2xl gap-4 text-lg">
              {p.approach.map((a) => <li key={a} className="border-l-4 border-accent pl-4">{a}</li>)}
            </ul>
          </section>
          <section>
            <h2 className="text-3xl md:text-4xl"><Wipe>How it fits together</Wipe></h2>
            <ol className="mt-6">
              {p.architecture.map((row, i) => (
                <li key={row.label}>
                  {i > 0 && <span className="ml-8 block h-8 w-1 bg-ink" aria-hidden="true" />}
                  <div className="box grid gap-4 p-4 sm:grid-cols-4 sm:items-center">
                    <h3 className="font-sans text-base tracking-normal">{row.label}</h3>
                    <ul className="flex flex-wrap gap-2 sm:col-span-3">
                      {row.nodes.map((n) => <li key={n} className="border-2 border-edge bg-page px-3 py-2 text-sm">{n}</li>)}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </section>
          <section>
            <h2 className="text-3xl md:text-4xl"><Wipe>What came of it</Wipe></h2>
            <dl className="mt-6 grid gap-6 sm:grid-cols-3">
              {p.results.map((r) => (
                <div key={r.label} className="flex flex-col-reverse justify-end gap-2 border-t-4 border-ink pt-4"><dt className="text-mute">{r.label}</dt><dd className="font-display text-4xl font-extrabold tracking-tight">{r.value}</dd></div>
              ))}
            </dl>
            <p className="mt-6 max-w-2xl text-sm text-mute">{p.resultNote}</p>
          </section>
        </div>
      </div>
      <Link href={`/work/${next.slug}`} className="band-ink group block border-t-2 border-edge">
        <span className="wrap block py-16"><span className="text-mute">Next project</span><strong className="h-poster block font-display font-extrabold group-hover:text-accent">{next.name}</strong></span>
      </Link>
    </article>
  );
}
