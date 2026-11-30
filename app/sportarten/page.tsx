import Link from "next/link";
import { SportCard } from "../components/sport-card";
import { SPORTS } from "../lib/data";

export const metadata = { title: "Sportarten" };

export default function Sportarten() {
  const categories = Array.from(new Set(SPORTS.map((s) => s.category)));

  return (
    <>
      <section className="pt-24 pb-10 md:pt-40 md:pb-20">
        <div className="mx-auto max-w-[1360px] px-5 md:px-10 grid gap-8 md:gap-10 md:grid-cols-12 items-end">
          <div className="md:col-span-7">
            <p className="text-[11px] uppercase tracking-[0.28em] text-ocker-deep">Sportangebote</p>
            <h1 className="mt-5 font-display text-[clamp(2.5rem,11vw,6.5rem)] leading-[0.95] tracking-[-0.02em] text-ink">
              Acht Wege, bei der SG Schmelz <span className="italic text-ocker-deep">anzufangen</span>.
            </h1>
          </div>
          <div className="md:col-span-5 text-ink/80 text-base md:text-lg leading-[1.7] md:leading-[1.75]">
            <p>
              Jede Abteilung hat ihren eigenen Charakter, ihre Trainerinnen und Trainer, und ihre eingespielten Gruppen. Finde heraus, welche Disziplin zu dir passt, und komm zum Probetraining vorbei.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {categories.map((c) => (
                <span key={c} className="text-xs uppercase tracking-[0.22em] px-3 py-1.5 border border-line rounded-full text-ink/70">
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="pb-24 md:pb-32">
        <div className="mx-auto max-w-[1360px] px-5 md:px-10">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SPORTS.map((sport, i) => (
              <SportCard key={sport.slug} sport={sport} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 md:py-28 bg-paper">
        <div className="mx-auto max-w-[1100px] px-5 md:px-10 text-center">
          <p className="text-[11px] uppercase tracking-[0.28em] text-ocker-deep">Nicht sicher?</p>
          <h2 className="mt-6 font-display text-3xl md:text-5xl leading-[1.05] text-ink">
            Wir helfen bei der Wahl.
          </h2>
          <p className="mt-6 max-w-xl mx-auto text-ink/70 leading-[1.75]">
            Schreib uns kurz, wer trainieren möchte und in welchem Alter. Wir melden uns mit einer passenden Empfehlung und den nächsten Terminen.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/kontakt" className="btn-primary">Kontakt aufnehmen</Link>
            <Link href="/trainingszeiten" className="btn-ghost">Trainingszeiten ansehen</Link>
          </div>
        </div>
      </section>
    </>
  );
}
