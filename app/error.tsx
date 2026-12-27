"use client";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="wrap min-h-[70vh] pt-48 pb-16"><h1 className="text-5xl">This page didn't load</h1><p className="mt-4 text-lg">Something broke on my side. Trying again often fixes it.</p><button type="button" onClick={reset} className="btn btn-primary mt-8">Try again</button></section>
  );
}
