import Link from "next/link";
import { SITE, BENEFITS } from "../lib/data";

export const metadata = { title: "Mitgliedschaft" };

const STEPS = [
  {
    step: "01",
    title: "Sportart aussuchen",
    body: "Finde die Abteilung, die dich interessiert. Jede Abteilung hat eigene Trainingszeiten und Ansprechpartner.",
  },
  {
    step: "02",
    title: "Probetraining mitmachen",
    body: "Komm einmal kostenlos zum Training. Du brauchst nur Sportkleidung und Lust auf Bewegung.",
  },
  {
    step: "03",
    title: "Mitglied werden",
    body: "Wenn es passt, füll den Aufnahmeantrag aus. Mit einer Mitgliedschaft stehen dir alle Angebote offen.",
  },
];

export default function Mitgliedschaft() {
  return (
    <>
      <section className="pt-24 pb-10 md:pt-40 md:pb-24">
        <div className="mx-auto max-w-[1360px] px-5 md:px-10 grid gap-8 md:gap-10 md:grid-cols-12 items-end">
          <div className="md:col-span-7">
            <p className="text-[11px] uppercase tracking-[0.28em] text-ocker-deep">Mitgliedschaft</p>
            <h1 className="mt-5 font-display text-[clamp(2.5rem,11vw,6.5rem)] leading-[0.95] tracking-[-0.02em] text-ink">
              Ein Beitrag. <span className="italic text-ocker-deep">Acht Sportarten.</span>
            </h1>
          </div>
          <div className="md:col-span-5 text-ink/80 text-base md:text-lg leading-[1.7] md:leading-[1.75]">
            <p>
              Mit einer Mitgliedschaft in der Sportgemeinschaft Schmelz nutzt du alle Angebote unserer Abteilungen. Besondere Konditionen gibt es für Familien.
            </p>
          </div>
        </div>
      </section>

      <section className="pb-24 md:pb-32">
        <div className="mx-auto max-w-[1360px] px-5 md:px-10 grid gap-5 md:grid-cols-3">
          {STEPS.map((s) => (
            <div key={s.step} className="bg-paper border border-line rounded-[6px] p-8 md:p-10">
              <span className="font-display italic text-ocker-deep text-xl">{s.step}</span>
              <h3 className="mt-6 font-display text-3xl text-ink leading-[1.1]">{s.title}</h3>
              <p className="mt-4 text-ink/70 leading-[1.7]">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 md:py-32 bg-paper">
        <div className="mx-auto max-w-[1360px] px-5 md:px-10 grid gap-10 md:gap-12 md:grid-cols-12 items-start">
          <div className="md:col-span-4">
            <p className="text-[11px] uppercase tracking-[0.28em] text-ocker-deep">Dein Vorteil</p>
            <h2 className="mt-5 font-display text-3xl md:text-5xl text-ink leading-[1.05]">
              Warum SG Schmelz.
            </h2>
          </div>
          <div className="md:col-span-7 md:col-start-6 grid sm:grid-cols-2 gap-x-10 gap-y-12">
            {BENEFITS.map((b, i) => (
              <div key={b.title}>
                <span className="font-display italic text-ocker text-xl">0{i + 1}</span>
                <h3 className="mt-3 font-display text-2xl text-ink leading-[1.15]">{b.title}</h3>
                <p className="mt-3 text-ink/70 leading-[1.7]">{b.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-32">
        <div className="mx-auto max-w-[1360px] px-5 md:px-10 grid gap-10 md:gap-12 md:grid-cols-12 items-end">
          <div className="md:col-span-7">
            <p className="text-[11px] uppercase tracking-[0.28em] text-ocker-deep">Mitgliedsbeiträge</p>
            <h2 className="mt-5 font-display text-3xl md:text-5xl text-ink leading-[1.05]">
              Aktuelle Konditionen auf Anfrage.
            </h2>
            <p className="mt-6 text-ink/70 leading-[1.75] max-w-xl">
              Die genauen Beiträge und Familienkonditionen nennen wir dir gern direkt. Ruf uns an oder schreib uns, dann bekommst du eine persönliche Auskunft, die zu deiner Situation passt.
            </p>
          </div>
          <div className="md:col-span-4 md:col-start-9">
            <div className="rounded-[6px] bg-ink text-paper p-8 md:p-10">
              <p className="text-[11px] uppercase tracking-[0.25em] text-paper/70">Direkt fragen</p>
              <p className="mt-6 font-display text-2xl leading-[1.15]">
                <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="hover:text-ocker transition-colors">{SITE.phone}</a>
              </p>
              <p className="mt-2 font-display text-xl text-paper/80">
                <a href={`tel:${SITE.mobile.replace(/\s/g, "")}`} className="hover:text-ocker transition-colors">{SITE.mobile}</a>
              </p>
              <div className="my-6 h-[1px] bg-paper/15" />
              <a href={`mailto:${SITE.email}`} className="link-underline text-paper">{SITE.email}</a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-32 bg-cream">
        <div className="mx-auto max-w-[1100px] px-5 md:px-10 text-center">
          <p className="text-[11px] uppercase tracking-[0.28em] text-ocker-deep">Nächster Schritt</p>
          <h2 className="mt-6 font-display text-[clamp(2.25rem,10vw,5rem)] leading-[1] text-ink">
            Komm zum <span className="italic text-ocker-deep">Probetraining</span>.
          </h2>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link href="/sportarten" className="btn-primary">Sportart wählen</Link>
            <Link href="/trainingszeiten" className="btn-ghost">Zeiten ansehen</Link>
          </div>
        </div>
      </section>
    </>
  );
}
