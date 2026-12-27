import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";

/** Heading text that a color block uncovers as it scrolls into view. */
export const Wipe = ({ children }: { children: ReactNode }) => <span className="wipe">{children}</span>;

export function PageTitle({ title, lead }: { title: string; lead: string }) {
  return (
    <section className="band-yellow border-b-2 border-edge">
      <div className="wrap pt-32 pb-12 md:pt-48 md:pb-16">
        <h1 className="h-poster">{title}</h1>
        <p className="mt-6 max-w-xl text-lg">{lead}</p>
      </div>
    </section>
  );
}

type MediaProps = { src: string | null; file: string; alt: string; className?: string; sizes: string; priority?: boolean };

/** Shows the image, or a labelled slot that names the file to add. */
export function Media({ src, file, alt, className = "", sizes, priority }: MediaProps) {
  return (
    <div className={`relative overflow-hidden border-2 border-edge ${className}`}>
      {/* Taller than its frame, so it can move inside it while the page scrolls */}
      <div className="drift absolute inset-x-0 -inset-y-8" style={{ "--drift": "2rem" } as CSSProperties}>
        {src ? <Image src={src} alt={alt} fill sizes={sizes} preload={priority} className="object-cover" /> : <div className="slot size-full" />}
      </div>
      {!src && <p className="absolute bottom-3 left-3 z-10 mr-3 border-2 border-edge bg-surface px-2 py-1 font-mono text-xs break-all text-ink">Add image: {file}</p>}
    </div>
  );
}
