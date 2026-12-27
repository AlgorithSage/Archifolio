import Link from "next/link";
import { profile } from "@/content/profile";

export function SiteFooter() {
  return (
    <footer className="band-ink border-t-2 border-edge">
      <div className="wrap flex flex-col gap-6 py-12 md:flex-row md:items-center md:justify-between">
        <p className="text-mute">© {new Date().getFullYear()} {profile.name}, {profile.location}</p>
        <ul className="flex flex-wrap gap-6">
          <li><a className="link" href={profile.links.github}>GitHub</a></li>
          <li><a className="link" href={profile.links.linkedin}>LinkedIn</a></li>
          <li><a className="link" href={profile.links.leetcode}>LeetCode</a></li>
          <li><Link className="link" href="/privacy">Privacy</Link></li>
        </ul>
      </div>
    </footer>
  );
}
