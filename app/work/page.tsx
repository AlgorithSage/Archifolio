import type { Metadata } from "next";
import { PageTitle } from "@/components/ui";
import { WorkExplorer } from "@/components/work-explorer";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { findImage } from "@/lib/media";

export const metadata: Metadata = { title: "Work", description: "AI products, browser agents, research systems and websites by Archisman Chakraborty." };

export default function WorkPage() {
  const images = Object.fromEntries(projects.map((p) => [p.slug, findImage(`projects/${p.slug}`)]));
  return (
    <>
      <PageTitle title="Work" lead="Five projects, from healthcare to browser agents. Switch views to compare them or see them in order." />
      <section className="wrap py-16 md:py-24">
        <WorkExplorer images={images} />
        <p className="mt-16 text-lg">Smaller experiments live <a className="link" href={profile.links.github}>on my GitHub</a>.</p>
      </section>
    </>
  );
}
