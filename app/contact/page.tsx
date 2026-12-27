import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { PageTitle } from "@/components/ui";
import { profile } from "@/content/profile";
import { findResume } from "@/lib/media";

export const metadata: Metadata = { title: "Contact", description: `Get in touch with ${profile.name}.` };

export default function Contact() {
  const resume = findResume();
  return (
    <>
      <PageTitle title="Contact" lead="Hiring, researching or building something? Tell me what you need." />
      <div className="wrap grid gap-16 py-16 md:py-24 lg:grid-cols-12">
        <div className="lg:col-span-7"><ContactForm /></div>
        <div className="lg:col-span-4 lg:col-start-9">
          <h2 className="text-2xl">Or find me here</h2>
          <ul className="mt-6 grid gap-4 text-lg">
            <li><a className="link break-all" href={`mailto:${profile.email}`}>{profile.email}</a></li>
            <li><a className="link" href={profile.links.linkedin}>LinkedIn</a></li>
            <li><a className="link" href={profile.links.github}>GitHub</a></li>
            <li><a className="link" href={profile.links.leetcode}>LeetCode</a></li>
            {resume && <li><a className="link" href={resume} download>Resume (PDF)</a></li>}
          </ul>
          <p className="mt-8 text-mute">{profile.location}</p>
        </div>
      </div>
    </>
  );
}
