import type { Metadata } from "next";
import { PageTitle } from "@/components/ui";
import { profile } from "@/content/profile";

export const metadata: Metadata = { title: "Privacy", description: "What this site does with your data." };

export default function Privacy() {
  return (
    <>
      <PageTitle title="Privacy" lead="The short version: I only see what you choose to send me." />
      <div className="wrap grid gap-12 py-16 text-lg md:py-24 [&_h2]:text-2xl [&_p]:mt-3 [&_p]:max-w-2xl">
        <section><h2>Contact form</h2><p>Your name, email address and message are sent to my inbox through an email service called Resend. I use them only to reply. The form also checks your IP address briefly to block spam.</p></section>
        <section><h2>Theme choice</h2><p>If you switch between light and dark, your browser remembers it on your device. It is never sent to me.</p></section>
        <section><h2>Tracking</h2><p>This site sets no advertising or tracking cookies.</p></section>
        <section><h2>Your data</h2><p>To see or delete what you sent me, write to <a className="link break-all" href={`mailto:${profile.email}`}>{profile.email}</a>.</p></section>
      </div>
    </>
  );
}
