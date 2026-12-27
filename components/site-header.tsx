"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ThemeToggle } from "./theme-toggle";

const links = [["/work", "Work"], ["/dashboard", "Dashboard"], ["/research", "Research"], ["/about", "About"], ["/contact", "Contact"]] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const item = (href: string) => {
    const active = pathname === href || pathname.startsWith(`${href}/`);
    return { "aria-current": active ? ("page" as const) : undefined, className: `flex min-h-12 items-center px-4 font-medium border-edge ${active ? "bg-ink text-page" : "hover:bg-accent hover:text-on-accent"}` };
  };

  return (
    <header className="fixed inset-x-4 top-4 z-50 mx-auto max-w-[76rem] md:inset-x-8">
      <div className="box flex items-stretch justify-between">
        <Link href="/" onClick={() => setOpen(false)} className="flex min-h-12 items-center gap-3 pr-4 font-display text-lg font-extrabold">
          <span className="grid size-12 place-items-center bg-accent text-on-accent" aria-hidden="true">AC</span>
          <span>Archisman<span className="max-sm:sr-only"> Chakraborty</span></span>
        </Link>
        <div className="flex">
          <nav aria-label="Main" className="hidden lg:flex">
            {links.map(([href, name]) => { const p = item(href); return <Link key={href} href={href} {...p} className={`${p.className} border-l-2`}>{name}</Link>; })}
          </nav>
          <ThemeToggle />
          <button type="button" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)} className="min-h-12 border-l-2 border-edge px-4 font-medium lg:hidden">{open ? "Close" : "Menu"}</button>
        </div>
      </div>
      <nav id="mobile-menu" aria-label="Mobile" hidden={!open} className="box border-t-0 lg:hidden">
        {links.map(([href, name]) => { const p = item(href); return <Link key={href} href={href} {...p} onClick={() => setOpen(false)} className={`${p.className} border-t-2 first:border-t-0 text-xl`}>{name}</Link>; })}
      </nav>
    </header>
  );
}
