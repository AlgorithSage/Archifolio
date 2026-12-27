"use server";

import { headers } from "next/headers";
import { z } from "zod";
import { profile } from "@/content/profile";

const schema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(80, "Keep your name under 80 characters."),
  email: z.email("Enter an email address like name@example.com.").max(200),
  message: z.string().trim().min(20, "Write at least 20 characters so I know how to help.").max(3000, "Keep the message under 3,000 characters."),
});

export type ContactState = {
  status: "idle" | "sent" | "invalid" | "failed";
  errors?: Partial<Record<"name" | "email" | "message", string>>;
  values?: { name: string; email: string; message: string };
};

// Per server instance. Enough to stop casual abuse; use a shared store such as Redis if spam gets through.
const WINDOW = 10 * 60_000;
const LIMIT = 3;
const hits = new Map<string, number[]>();

function limited(ip: string) {
  const now = Date.now();
  for (const [key, times] of hits) if (times.every((t) => now - t > WINDOW)) hits.delete(key);
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  if (recent.length >= LIMIT) return true;
  hits.set(ip, [...recent, now]);
  return false;
}

export async function sendMessage(_: ContactState, form: FormData): Promise<ContactState> {
  const text = (key: string) => { const v = form.get(key); return typeof v === "string" ? v : ""; };
  const values = { name: text("name"), email: text("email"), message: text("message") };
  if (text("company")) return { status: "sent" }; // Hidden field: only bots fill it in.

  const parsed = schema.safeParse(values);
  if (!parsed.success) {
    const fields = z.flattenError(parsed.error).fieldErrors;
    return { status: "invalid", values, errors: { name: fields.name?.[0], email: fields.email?.[0], message: fields.message?.[0] } };
  }

  const key = process.env.RESEND_API_KEY;
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (!key || limited(ip)) return { status: "failed", values };

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || "Portfolio <onboarding@resend.dev>",
        to: profile.email,
        reply_to: parsed.data.email,
        subject: `Portfolio message from ${parsed.data.name.replace(/[\r\n]+/g, " ")}`,
        text: `${parsed.data.message}\n\n${parsed.data.name}\n${parsed.data.email}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`Resend returned ${res.status}`);
    return { status: "sent" };
  } catch (error) {
    console.error("Contact form failed:", error instanceof Error ? error.message : error);
    return { status: "failed", values };
  }
}
