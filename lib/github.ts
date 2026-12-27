import "server-only";
import { z } from "zod";
import { profile } from "@/content/profile";

const repoSchema = z.array(z.object({
  name: z.string(), html_url: z.string(), language: z.string().nullable(), stargazers_count: z.number(),
  pushed_at: z.string(), created_at: z.string(), fork: z.boolean(),
}));
const userSchema = z.object({ public_repos: z.number(), followers: z.number() });

async function get<T>(path: string, schema: z.ZodType<T>): Promise<T> {
  const res = await fetch(`https://api.github.com${path}`, {
    headers: { Accept: "application/vnd.github+json" },
    next: { revalidate: 3600 },
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`GitHub returned ${res.status}`);
  return schema.parse(await res.json());
}

export type GithubSummary = {
  repos: number; stars: number; followers: number;
  languages: { name: string; count: number }[];
  recent: { name: string; url: string; language: string; pushed: string }[];
  months: { month: string; count: number }[];
};

/** Returns null when GitHub can't be reached, so the page can say so instead of showing made-up numbers. */
export async function getGithub(): Promise<GithubSummary | null> {
  const base = `/users/${profile.githubUser}`;
  try {
    const [user, repos] = await Promise.all([
      get(base, userSchema),
      get(`${base}/repos?per_page=100&sort=pushed`, repoSchema),
    ]);
    const own = repos.filter((r) => !r.fork);
    const counts = new Map<string, number>();
    for (const r of own) if (r.language) counts.set(r.language, (counts.get(r.language) ?? 0) + 1);
    const now = new Date();
    const months = Array.from({ length: 12 }, (_, i) => {
      const month = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 11 + i, 1)).toISOString().slice(0, 7);
      return { month, count: own.filter((r) => r.created_at.startsWith(month)).length };
    });
    return {
      repos: user.public_repos, followers: user.followers,
      stars: own.reduce((n, r) => n + r.stargazers_count, 0),
      languages: [...counts].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count),
      recent: own.filter((r) => r.name !== profile.githubUser).slice(0, 5).map((r) => ({ name: r.name, url: r.html_url, language: r.language ?? "Other", pushed: r.pushed_at.slice(0, 10) })),
      months,
    };
  } catch (error) {
    console.error("GitHub data unavailable:", error instanceof Error ? error.message : error);
    return null;
  }
}
