import Link from "next/link";
import { SITE, VORSTAND, SPORTS } from "../lib/data";

export const metadata = { title: "Kontakt" };

export default function Kontakt() {
  return (
    <>
      <section className="pt-24 pb-10 md:pt-40 md:pb-24">
        <div className="mx-auto max-w-[1360px] px-5 md:px-10 grid gap-8 md:gap-10 md:grid-cols-12 items-end">
          <div className="md:col-span-7">
            <p className="text-[11px] uppercase tracking-[0.28em] text-ocker-deep">Kontakt</p>
            <h1 className="mt-5 font-display text-[clamp(2.5rem,11vw,6.5rem)] leading-[0.95] tracking-[-0.02em] text-ink">
              Schreib uns. <span className="italic text-ocker-deep">Oder ruf einfach an.</span>
            </h1>
          </div>
          <div className="md:col-span-5 text-ink/80 text-base md:text-lg leading-[1.7] md:leading-[1.75]">
            <p>
              Für Fragen zu Abteilungen, Probetraining oder Mitgliedschaft erreichst du uns telefonisch oder per Mail. Für fachliche Fragen empfehlen wir den direkten Kontakt zur Abteilungsleitung.
            </p>
          </div>
        </div>
      </section>

      <section className="pb-24 md:pb-32">
        <div className="mx-auto max-w-[1360px] px-5 md:px-10 grid gap-5 md:grid-cols-3">
          <div className="bg-paper border border-line rounded-[6px] p-6 md:p-10">
            <p className="text-[11px] uppercase tracking-[0.22em] text-ocker-deep">Geschäftsstelle</p>
            <address className="not-italic mt-6 font-display text-xl text-ink leading-[1.3]">
              {SITE.name}<br />
              {SITE.address.street}<br />
              {SITE.address.zip} {SITE.address.city}
            </address>
            <p className="mt-6 text-sm text-muted">{SITE.register}</p>
          </div>

          <div className="bg-ink text-paper rounded-[6px] p-6 md:p-10">
            <p className="text-[10px] md:text-[11px] uppercase tracking-[0.2em] md:tracking-[0.22em] text-paper/60">Telefon</p>
            <p className="mt-5 md:mt-6 font-display text-2xl leading-[1.2]">
              <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="hover:text-ocker transition-colors">{SITE.phone}</a>
            </p>
            <p className="mt-3 font-display text-lg md:text-xl text-paper/80">
              <a href={`tel:${SITE.mobile.replace(/\s/g, "")}`} className="hover:text-ocker transition-colors">{SITE.mobile}</a>
            </p>
            <div className="my-5 md:my-6 h-[1px] bg-paper/15" />
            <p className="text-[10px] md:text-[11px] uppercase tracking-[0.2em] md:tracking-[0.22em] text-paper/60">E-Mail</p>
            <a href={`mailto:${SITE.email}`} className="mt-3 md:mt-4 inline-block link-underline text-paper break-all">{SITE.email}</a>
          </div>

          <div className="bg-paper border border-line rounded-[6px] p-6 md:p-10">
            <p className="text-[11px] uppercase tracking-[0.22em] text-ocker-deep">Vorstand</p>
            <ul className="mt-6 space-y-5">
              {VORSTAND.map((v) => (
                <li key={v.name}>
                  <p className="text-sm text-muted">{v.role}</p>
                  <p className="font-display text-xl text-ink">{v.name}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-32 bg-paper">
        <div className="mx-auto max-w-[1360px] px-5 md:px-10">
          <div className="grid gap-8 md:gap-10 md:grid-cols-12 items-end mb-8 md:mb-12">
            <div className="md:col-span-7">
              <p className="text-[11px] uppercase tracking-[0.28em] text-ocker-deep">Abteilungen direkt</p>
              <h2 className="mt-5 font-display text-3xl md:text-5xl text-ink leading-[1.05]">
                Wer in welcher Abteilung Auskunft gibt.
              </h2>
            </div>
            <div className="md:col-span-5 text-ink/70 leading-[1.75]">
              Für fachliche Fragen, Probetermine oder Materialien erreichst du die Abteilungsleitung am schnellsten.
            </div>
          </div>

          <ul className="divide-y divide-line border-y border-line">
            {SPORTS.filter((s) => s.leader).map((s) => (
              <li key={s.slug} className="py-4 md:py-5 flex flex-col md:grid md:grid-cols-12 md:gap-4 gap-1 md:items-baseline">
                <Link href={`/sportarten/${s.slug}`} className="md:col-span-5 font-display text-lg md:text-2xl text-ink link-underline leading-[1.2]">
                  {s.name}
                </Link>
                <span className="md:col-span-4 text-ink/80 text-sm md:text-base">{s.leader}</span>
                <span className="hidden md:block col-span-3 text-right text-xs uppercase tracking-[0.2em] text-muted">
                  {s.category}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16 md:py-32">
        <div className="mx-auto max-w-[1100px] px-5 md:px-10 text-center">
          <p className="text-[11px] uppercase tracking-[0.28em] text-ocker-deep">Anfahrt</p>
          <h2 className="mt-6 font-display text-3xl md:text-5xl text-ink leading-[1.05]">
            Mittendrin in Schmelz.
          </h2>
          <p className="mt-6 max-w-xl mx-auto text-ink/70 leading-[1.75]">
            Trainingsstätten in Schmelz und Michelbach sowie unser Außengelände im Industriegebiet Ost sind in wenigen Minuten erreichbar.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                `${SITE.address.street}, ${SITE.address.zip} ${SITE.address.city}`
              )}`}
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
            >
              Route anzeigen
            </a>
            <Link href="/trainingszeiten" className="btn-ghost">Trainingszeiten</Link>
          </div>
        </div>
      </section>
    </>
  );
}
