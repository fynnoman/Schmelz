import Image from "next/image";
import Link from "next/link";
import { EVENTS } from "../lib/data";

export const metadata = { title: "Veranstaltungen" };

export default function Veranstaltungen() {
  return (
    <>
      <section className="pt-24 pb-10 md:pt-40 md:pb-24">
        <div className="mx-auto max-w-[1360px] px-5 md:px-10 grid gap-8 md:gap-10 md:grid-cols-12 items-end">
          <div className="md:col-span-7">
            <p className="text-[11px] uppercase tracking-[0.28em] text-ocker-deep">Veranstaltungen</p>
            <h1 className="mt-5 font-display text-[clamp(2.5rem,11vw,6.5rem)] leading-[0.95] tracking-[-0.02em] text-ink">
              Momente aus <span className="italic text-ocker-deep">unserem Verein</span>.
            </h1>
          </div>
          <div className="md:col-span-5 text-ink/80 text-base md:text-lg leading-[1.7] md:leading-[1.75]">
            <p>
              Turniere, Vorführungen, Vereinsfeste. Was im Training beginnt, findet im Vereinsleben seinen Rahmen. Hier sammeln wir Berichte und Rückblicke aus unseren Abteilungen.
            </p>
          </div>
        </div>
      </section>

      <section className="pb-24 md:pb-32">
        <div className="mx-auto max-w-[1360px] px-5 md:px-10 space-y-16">
          {EVENTS.map((e, i) => (
            <article key={e.title} className="grid gap-8 md:gap-10 md:grid-cols-12 items-center">
              <div className={`md:col-span-7 ${i % 2 ? "md:order-2" : ""}`}>
                <div className="relative aspect-[4/3] md:aspect-[16/10] overflow-hidden rounded-[6px]">
                  <Image
                    src={e.image}
                    alt={e.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 60vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="md:col-span-5">
                <div className="flex items-center gap-4 text-xs uppercase tracking-[0.2em] text-muted">
                  <span>{e.date}</span>
                  <span className="inline-block h-[1px] w-6 bg-ink/40" />
                  <span>{e.place}</span>
                </div>
                <h2 className="mt-4 font-display text-3xl md:text-5xl text-ink leading-[1.05]">{e.title}</h2>
                <p className="mt-6 text-ink/70 leading-[1.75]">{e.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="py-14 md:py-28 bg-paper">
        <div className="mx-auto max-w-[1100px] px-5 md:px-10 text-center">
          <p className="text-[11px] uppercase tracking-[0.28em] text-ocker-deep">Mitmachen</p>
          <h2 className="mt-6 font-display text-3xl md:text-5xl text-ink leading-[1.05]">
            Nächste Veranstaltung erleben.
          </h2>
          <p className="mt-6 max-w-xl mx-auto text-ink/70 leading-[1.75]">
            Hinweise zu kommenden Turnieren, Vorführungen und Vereinsterminen findest du in den Abteilungen. Abonniere uns zudem auf den Social-Kanälen der Abteilungen.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/sportarten" className="btn-primary">Abteilungen ansehen</Link>
            <Link href="/kontakt" className="btn-ghost">Mitteilen was ansteht</Link>
          </div>
        </div>
      </section>
    </>
  );
}
