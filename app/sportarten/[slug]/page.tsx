import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SPORTS, TRAINING } from "../../lib/data";

export function generateStaticParams() {
  return SPORTS.map((s) => ({ slug: s.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const sport = SPORTS.find((s) => s.slug === slug);
  return { title: sport?.name ?? "Sportart" };
}

export default async function SportDetail({ params }: Props) {
  const { slug } = await params;
  const sport = SPORTS.find((s) => s.slug === slug);
  if (!sport) notFound();

  const schedule = TRAINING.filter((t) =>
    t.sport.toLowerCase().includes(sport.name.split(" ")[0].toLowerCase())
  );

  const idx = SPORTS.findIndex((s) => s.slug === sport.slug);
  const prev = SPORTS[(idx - 1 + SPORTS.length) % SPORTS.length];
  const next = SPORTS[(idx + 1) % SPORTS.length];

  return (
    <>
      <section className="pt-24 md:pt-32">
        <div className="mx-auto max-w-[1360px] px-5 md:px-10">
          <nav className="text-sm text-muted mb-10">
            <Link href="/sportarten" className="link-underline">Sportarten</Link>
            <span className="mx-2">·</span>
            <span className="text-ink">{sport.name}</span>
          </nav>

          <div className="grid gap-10 md:gap-12 md:grid-cols-12 items-end">
            <div className="md:col-span-7">
              <p className="text-[11px] uppercase tracking-[0.28em] text-ocker-deep">
                Abteilung · {sport.category}
              </p>
              <h1 className="mt-5 font-display text-[clamp(2.5rem,11vw,6rem)] leading-[0.95] tracking-[-0.02em] text-ink">
                {sport.name}
              </h1>
              <p className="mt-5 md:mt-6 text-xl md:text-3xl italic text-ocker-deep font-display">
                {sport.tagline}
              </p>
            </div>
            <div className="md:col-span-5 text-ink/80 text-base md:text-lg leading-[1.7] md:leading-[1.75]">
              <p>{sport.description}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/mitgliedschaft" className="btn-primary">Probetraining</Link>
                {sport.externalUrl && (
                  <a href={sport.externalUrl} target="_blank" rel="noreferrer" className="btn-ghost">
                    Abteilungsseite
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 md:py-20">
        <div className="mx-auto max-w-[1360px] px-5 md:px-10">
          <div className="relative aspect-[4/3] md:aspect-[21/9] overflow-hidden rounded-[6px]">
            <Image
              src={sport.image}
              alt={sport.imageAlt}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="pb-16 md:pb-32">
        <div className="mx-auto max-w-[1360px] px-5 md:px-10 grid gap-10 md:gap-16 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="text-[11px] uppercase tracking-[0.28em] text-ocker-deep">Im Training</p>
            <h2 className="mt-5 font-display text-3xl md:text-5xl text-ink leading-[1.05]">
              Was dich erwartet.
            </h2>
            <ul className="mt-8 md:mt-10 divide-y divide-line border-y border-line">
              {sport.details.map((d, i) => (
                <li key={d} className="flex items-baseline gap-4 md:gap-6 py-4 md:py-5">
                  <span className="text-muted text-xs md:text-sm w-6 tabular-nums shrink-0">0{i + 1}</span>
                  <span className="text-ink text-base md:text-lg leading-[1.55] md:leading-[1.6]">{d}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="md:col-span-4 md:col-start-9 space-y-10">
            {sport.leader && (
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-muted">Abteilungsleitung</p>
                <p className="mt-3 font-display text-2xl text-ink">{sport.leader}</p>
              </div>
            )}

            {schedule.length > 0 && (
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-muted">Trainingszeiten</p>
                <ul className="mt-4 space-y-3">
                  {schedule.map((s, i) => (
                    <li key={i} className="flex items-baseline gap-4 text-ink border-b border-line pb-3">
                      <span className="w-20 shrink-0 text-sm text-muted">{s.day}</span>
                      <span className="flex-1 font-display text-lg">{s.time}</span>
                    </li>
                  ))}
                </ul>
                {sport.trainingHints && (
                  <ul className="mt-4 space-y-1.5">
                    {sport.trainingHints.map((h) => (
                      <li key={h} className="text-xs uppercase tracking-[0.2em] text-muted">
                        {h}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            {sport.externalUrl && (
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-muted">Mehr erfahren</p>
                <a
                  href={sport.externalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-block link-underline text-ink"
                >
                  {sport.externalUrl.replace(/^https?:\/\//, "")}
                </a>
              </div>
            )}
          </aside>
        </div>
      </section>

      <nav className="border-t border-line bg-paper">
        <div className="mx-auto max-w-[1360px] px-5 md:px-10 py-6 md:py-8 flex justify-between items-center gap-4">
          <Link href={`/sportarten/${prev.slug}`} className="group flex items-center gap-3 md:gap-4 text-ink min-w-0 flex-1">
            <span className="text-xl transition-transform group-hover:-translate-x-1 shrink-0">←</span>
            <span className="min-w-0">
              <span className="block text-[10px] md:text-[11px] uppercase tracking-[0.2em] md:tracking-[0.22em] text-muted">Vorher</span>
              <span className="block font-display text-base md:text-xl mt-1 truncate">{prev.name}</span>
            </span>
          </Link>
          <Link href={`/sportarten/${next.slug}`} className="group flex items-center gap-3 md:gap-4 text-ink text-right min-w-0 flex-1 justify-end">
            <span className="min-w-0">
              <span className="block text-[10px] md:text-[11px] uppercase tracking-[0.2em] md:tracking-[0.22em] text-muted">Nächste</span>
              <span className="block font-display text-base md:text-xl mt-1 truncate">{next.name}</span>
            </span>
            <span className="text-xl transition-transform group-hover:translate-x-1 shrink-0">→</span>
          </Link>
        </div>
      </nav>
    </>
  );
}
