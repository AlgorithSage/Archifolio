"use client";

import { useActionState } from "react";
import { type ContactState, sendMessage } from "@/app/contact/actions";
import { profile } from "@/content/profile";

const initial: ContactState = { status: "idle" };

export function ContactForm() {
  const [state, action, pending] = useActionState(sendMessage, initial);
  if (state.status === "sent") return <div className="box p-8" role="status"><h2 className="text-3xl">Message sent</h2><p className="mt-3 text-lg">Thanks for writing. I'll reply to the email address you gave.</p></div>;

  const field = (name: "name" | "email" | "message") => ({
    id: name, name, required: true, defaultValue: state.values?.[name], className: "field mt-2",
    "aria-invalid": state.errors?.[name] ? true : undefined, "aria-describedby": state.errors?.[name] ? `${name}-error` : undefined,
  });
  const error = (name: "name" | "email" | "message") => state.errors?.[name] && <p id={`${name}-error`} className="mt-2 font-medium text-signal">{state.errors[name]}</p>;
  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent("Hello from your portfolio")}&body=${encodeURIComponent(state.values?.message ?? "")}`;

  return (
    <form action={action} noValidate className="grid gap-6">
      {state.status === "failed" && (
        <div role="alert" className="box p-6"><p className="font-semibold">Your message wasn't sent.</p><p className="mt-2">Nothing is lost. <a className="link" href={mailto}>Send it from your email app</a> instead.</p></div>
      )}
      <div><label htmlFor="name" className="font-semibold">Your name</label><input {...field("name")} autoComplete="name" maxLength={80} />{error("name")}</div>
      <div><label htmlFor="email" className="font-semibold">Your email</label><input {...field("email")} type="email" autoComplete="email" maxLength={200} />{error("email")}</div>
      <div><label htmlFor="message" className="font-semibold">Message</label><textarea {...field("message")} rows={6} maxLength={3000} />{error("message")}</div>
      <div className="hidden" aria-hidden="true"><label htmlFor="company">Leave this empty</label><input id="company" name="company" tabIndex={-1} autoComplete="off" /></div>
      <button type="submit" disabled={pending} className="btn btn-primary justify-self-start">{pending ? "Sending" : "Send message"}</button>
    </form>
  );
}
