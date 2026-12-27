import Link from "next/link";

export default function NotFound() {
  return (
    <section className="band-yellow grid min-h-[80vh] items-end">
      <div className="wrap pt-32 pb-16"><p className="font-display text-[length:min(38vw,24rem)] leading-[0.8] font-extrabold tracking-tighter" aria-hidden="true">404</p>
        <h1 className="mt-12 text-3xl">This page doesn't exist</h1><p className="mt-3 text-lg">The link may be old or mistyped.</p><Link href="/work" className="btn btn-primary mt-8">See my work</Link></div>
    </section>
  );
}
