import Image from "next/image";
import Link from "next/link";
import { SITE, VORSTAND } from "../lib/data";

export const metadata = { title: "Über den Verein" };

const TIMELINE = [
  { year: "1963", title: "Gründung", body: "Die Sportgemeinschaft Schmelz wird gegründet. Im Mittelpunkt steht die Sportakrobatik." },
  { year: "1970 bis 1990", title: "Nationale und internationale Erfolge", body: "Vereinsmitglieder erzielen in der Sportakrobatik Erfolge auf nationaler und internationaler Ebene." },
  { year: "ab 2000", title: "Breitensportverein", body: "Die SG Schmelz öffnet sich konsequent für neue Abteilungen und wird zum vielseitigen Breitensportverein für die ganze Familie." },
  { year: "heute", title: "Acht Abteilungen, eine Gemeinschaft", body: "Rund 500 Mitglieder, acht Abteilungen und eine starke Verbundenheit zu Schmelz und der Region prägen den Verein heute." },
];

export default function Verein() {
  return (
    <>
      <section className="pt-24 pb-10 md:pt-40 md:pb-24">
        <div className="mx-auto max-w-[1360px] px-5 md:px-10 grid gap-10 md:gap-12 md:grid-cols-12 items-end">
          <div className="md:col-span-7">
            <p className="text-[11px] uppercase tracking-[0.28em] text-ocker-deep">Der Verein</p>
            <h1 className="mt-5 font-display text-[clamp(2.5rem,11vw,6.5rem)] leading-[0.95] tracking-[-0.02em] text-ink">
              Seit <span className="italic text-ocker-deep">{SITE.founded}</span> in Schmelz.
            </h1>
          </div>
          <div className="md:col-span-5 text-ink/80 text-base md:text-lg leading-[1.7] md:leading-[1.75]">
            <p>
              Aus einer Gruppe von Sportakrobaten ist in über sechs Jahrzehnten einer der vielfältigsten Breitensportvereine im Saarland entstanden. Die SG Schmelz steht heute für Bewegung in jeder Lebensphase und ein Vereinsleben, das Generationen verbindet.
            </p>
          </div>
        </div>
      </section>

      <section className="relative">
        <div className="mx-auto max-w-[1360px] px-5 md:px-10">
          <div className="relative aspect-[4/3] md:aspect-[21/9] overflow-hidden rounded-[6px]">
            <Image
              src="https://images.unsplash.com/photo-1540539234-c14a20fb7c7b?w=2400&q=80&auto=format&fit=crop"
              alt="Vereinsleben, gemeinsame Bewegung in der Gruppe"
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-32">
        <div className="mx-auto max-w-[1360px] px-5 md:px-10 grid gap-10 md:gap-16 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="text-[11px] uppercase tracking-[0.28em] text-ocker-deep">Geschichte</p>
            <h2 className="mt-5 font-display text-3xl md:text-5xl leading-[1.02] text-ink">
              Von der Akrobatik zur Breite.
            </h2>
            <p className="mt-5 md:mt-6 text-ink/70 text-base md:text-lg leading-[1.7] md:leading-[1.75]">
              Was mit einer Idee begann, ist heute eine Gemeinschaft aus rund {SITE.members} Mitgliedern. Diese vier Kapitel beschreiben, wie wir dorthin gekommen sind.
            </p>
          </div>

          <ol className="md:col-span-7 md:col-start-6 space-y-8 md:space-y-10">
            {TIMELINE.map((t, i) => (
              <li key={t.year} className="pb-8 md:pb-10 border-b border-line last:border-0 last:pb-0">
                <div className="flex items-center gap-4 text-muted">
                  <span className="text-[10px] md:text-[11px] uppercase tracking-[0.2em] md:tracking-[0.22em] text-ocker-deep">Kapitel {i + 1}</span>
                  <span className="h-[1px] flex-1 bg-line" />
                  <span className="font-display text-base md:text-lg text-ink">{t.year}</span>
                </div>
                <h3 className="mt-3 md:mt-4 font-display text-2xl md:text-3xl text-ink leading-[1.1]">{t.title}</h3>
                <p className="mt-3 text-ink/70 text-base md:text-lg leading-[1.7] md:leading-[1.75]">{t.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-16 md:py-32 bg-paper">
        <div className="mx-auto max-w-[1360px] px-5 md:px-10">
          <div className="grid gap-10 md:gap-12 md:grid-cols-12 items-end mb-8 md:mb-12">
            <div className="md:col-span-7">
              <p className="text-[11px] uppercase tracking-[0.28em] text-ocker-deep">Vorstand</p>
              <h2 className="mt-5 font-display text-4xl md:text-6xl leading-[1] text-ink">
                Die Menschen hinter dem Verein.
              </h2>
            </div>
            <div className="md:col-span-5 text-ink/70 leading-[1.75]">
              Der Vorstand führt den Verein ehrenamtlich und mit Blick auf das, was eine Gemeinschaft ausmacht. Verlässlichkeit, Zeit und Nähe zur Basis.
            </div>
          </div>

          <div className="grid gap-4 md:gap-5 md:grid-cols-3">
            {VORSTAND.map((v) => (
              <div
                key={v.name}
                className="bg-cream border border-line rounded-[6px] p-6 md:p-10"
              >
                <p className="text-[10px] md:text-[11px] uppercase tracking-[0.2em] md:tracking-[0.22em] text-ocker-deep">{v.role}</p>
                <p className="mt-5 md:mt-6 font-display text-2xl md:text-3xl text-ink leading-[1.1]">{v.name}</p>
                {v.note && (
                  <p className="mt-5 md:mt-6 text-xs md:text-sm text-muted">{v.note}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-32">
        <div className="mx-auto max-w-[900px] px-5 md:px-10 text-center">
          <p className="text-[11px] uppercase tracking-[0.28em] text-ocker-deep">Haltung</p>
          <blockquote className="mt-6 font-display text-3xl md:text-5xl leading-[1.15] text-ink">
            <span className="italic text-ocker-deep">Gemeinschaft</span> entsteht nicht in einer Saison. Sie entsteht, wenn jede Woche jemand da ist, der die Tür aufschließt.
          </blockquote>
        </div>
      </section>

      <section className="py-14 md:py-28 bg-cream">
        <div className="mx-auto max-w-[1100px] px-5 md:px-10 flex flex-col md:flex-row gap-6 md:gap-10 items-start md:items-center justify-between">
          <h3 className="font-display text-2xl md:text-4xl text-ink leading-[1.15] md:leading-[1.1] max-w-xl">
            Lust auf eine Abteilung? Komm vorbei und trainier eine Runde kostenlos.
          </h3>
          <div className="flex flex-wrap gap-3">
            <Link href="/sportarten" className="btn-primary">Sportangebote</Link>
            <Link href="/kontakt" className="btn-ghost">Kontakt</Link>
          </div>
        </div>
      </section>
    </>
  );
}
