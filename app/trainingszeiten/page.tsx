import Link from "next/link";
import { TRAINING, VENUES } from "../lib/data";

export const metadata = { title: "Trainingszeiten" };

const DAYS = ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"];

export default function Trainingszeiten() {
  const byDay = DAYS.map((day) => ({
    day,
    entries: TRAINING.filter((t) => t.day === day),
  })).filter((g) => g.entries.length > 0);

  return (
    <>
      <section className="pt-24 pb-10 md:pt-40 md:pb-20">
        <div className="mx-auto max-w-[1360px] px-5 md:px-10 grid gap-8 md:gap-10 md:grid-cols-12 items-end">
          <div className="md:col-span-7">
            <p className="text-[11px] uppercase tracking-[0.28em] text-ocker-deep">Trainingszeiten</p>
            <h1 className="mt-5 font-display text-[clamp(2.5rem,11vw,6.5rem)] leading-[0.95] tracking-[-0.02em] text-ink">
              Die <span className="italic text-ocker-deep">Woche</span> der SG Schmelz.
            </h1>
          </div>
          <div className="md:col-span-5 text-ink/80 text-base md:text-lg leading-[1.7] md:leading-[1.75]">
            <p>
              Diese Übersicht bildet die bekannten Zeiten aus unseren Abteilungen ab. Beim Bogenschießen gelten die Hallenzeiten in der Wintersaison. Im Sommer trainiert die Abteilung auf dem vereinseigenen Außengelände.
            </p>
          </div>
        </div>
      </section>

      <section className="pb-16 md:pb-32">
        <div className="mx-auto max-w-[1360px] px-5 md:px-10 space-y-10 md:space-y-16">
          {byDay.map((group) => (
            <div key={group.day}>
              <div className="flex items-baseline gap-4 md:gap-6 border-b border-line pb-3 md:pb-4 mb-3 md:mb-4">
                <h2 className="font-display text-3xl md:text-5xl text-ink">{group.day}</h2>
                <span className="text-[10px] md:text-xs uppercase tracking-[0.2em] md:tracking-[0.22em] text-muted">
                  {group.entries.length} Angebot{group.entries.length > 1 ? "e" : ""}
                </span>
              </div>
              <ul className="divide-y divide-line">
                {group.entries.map((t, i) => (
                  <li key={i} className="py-4 md:py-5 flex flex-col md:grid md:grid-cols-12 md:gap-4 gap-1 md:items-baseline">
                    <span className="md:col-span-6 font-display text-lg md:text-2xl text-ink leading-[1.15]">{t.sport}</span>
                    <span className="md:col-span-3 text-ink/80 text-sm md:text-base">{t.time}</span>
                    {t.note && (
                      <span className="md:col-span-3 text-[10px] md:text-xs uppercase tracking-[0.2em] text-muted">
                        {t.note}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 md:py-32 bg-paper">
        <div className="mx-auto max-w-[1360px] px-5 md:px-10 grid gap-8 md:gap-10 md:grid-cols-12 items-start">
          <div className="md:col-span-5">
            <p className="text-[11px] uppercase tracking-[0.28em] text-ocker-deep">Trainingsstätten</p>
            <h2 className="mt-5 font-display text-3xl md:text-5xl text-ink leading-[1.05]">
              Wo wir uns treffen.
            </h2>
            <p className="mt-6 text-ink/70 leading-[1.75]">
              Unsere Abteilungen nutzen Hallen in Schmelz und Umgebung sowie das vereinseigene Bogenschießgelände.
            </p>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <ul className="space-y-4 md:space-y-6">
              {VENUES.map((v, i) => (
                <li key={v} className="grid grid-cols-12 gap-3 md:gap-4 border-b border-line pb-4 md:pb-6">
                  <span className="col-span-2 text-muted text-xs md:text-sm tabular-nums">0{i + 1}</span>
                  <span className="col-span-10 font-display text-xl md:text-2xl text-ink leading-[1.2]">{v}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-28">
        <div className="mx-auto max-w-[1100px] px-5 md:px-10 text-center">
          <p className="text-[11px] uppercase tracking-[0.28em] text-ocker-deep">Hinweis</p>
          <p className="mt-6 font-display text-3xl md:text-4xl text-ink leading-[1.15]">
            Trainingszeiten können sich ändern. Bei Ferien, Feiertagen und besonderen Terminen bitte vorab mit der Abteilungsleitung abstimmen.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link href="/sportarten" className="btn-primary">Zur Abteilung</Link>
            <Link href="/kontakt" className="btn-ghost">Nachfragen</Link>
          </div>
        </div>
      </section>
    </>
  );
}
