import Image from "next/image";
import Link from "next/link";
import type { Sport } from "../lib/data";

export function SportCard({ sport, index }: { sport: Sport; index: number }) {
  return (
    <Link
      href={`/sportarten/${sport.slug}`}
      className="group block relative overflow-hidden rounded-[6px] bg-paper border border-line/60 transition-all duration-500 hover:shadow-[0_30px_60px_-30px_rgba(14,36,64,0.35)]"
    >
      <div className="relative aspect-[5/4] sm:aspect-[4/5] overflow-hidden">
        <Image
          src={sport.image}
          alt={sport.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/0 via-ink/0 to-ink/85" />
        <span className="absolute top-4 left-4 md:top-5 md:left-5 inline-flex items-center gap-2 text-[10px] md:text-[11px] tracking-[0.2em] md:tracking-[0.22em] uppercase text-paper/85 bg-ink/40 backdrop-blur-sm px-2.5 py-1 md:px-3 md:py-1.5 rounded-full">
          {String(index + 1).padStart(2, "0")} · {sport.category}
        </span>
        <div className="absolute inset-x-0 bottom-0 p-5 md:p-7 text-paper">
          <p className="text-[10px] md:text-[11px] uppercase tracking-[0.2em] md:tracking-[0.22em] text-paper/70">{sport.tagline}</p>
          <h3 className="font-display text-2xl md:text-[2rem] leading-[1.08] md:leading-[1.05] mt-2">
            {sport.name}
          </h3>
          <div className="mt-4 md:mt-5 flex items-center gap-2 text-xs md:text-sm text-paper/90">
            <span>Abteilung entdecken</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="transition-transform group-hover:translate-x-1">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </div>
    </Link>
  );
}
