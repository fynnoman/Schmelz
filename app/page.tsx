import Image from "next/image";
import Link from "next/link";
import { SportCard } from "./components/sport-card";
import { SITE, SPORTS, BENEFITS, TRAINING, EVENTS, VENUES } from "./lib/data";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-cream pt-6">
        <div className="mx-auto max-w-[1360px] px-6 md:px-10">
          <div className="flex items-end justify-between gap-6 pt-4 pb-6">
            <div className="rise rise-1 flex items-center gap-4 text-[11px] uppercase tracking-[0.28em] text-muted">
              <span className="inline-block h-[1px] w-10 bg-ink/40" />
              Gegründet {SITE.founded} · {SITE.address.city}, {SITE.address.region}
            </div>
            <div className="rise rise-1 hidden md:flex items-center gap-4 text-[11px] uppercase tracking-[0.28em] text-muted">
              {SITE.members} Mitglieder · Acht Abteilungen
              <span className="inline-block h-[1px] w-10 bg-ink/40" />
            </div>
          </div>

          <div className="relative grid gap-10 md:grid-cols-12 items-end pb-10">
            <div className="md:col-span-7">
              <h1 className="font-display text-[clamp(3rem,8vw,7.5rem)] leading-[0.92] tracking-[-0.03em] text-ink">
                <span className="rise rise-1 block">Acht</span>
                <span className="rise rise-2 block italic text-ocker-deep">Sportangebote.</span>
                <span className="rise rise-3 block">Ein Verein.</span>
                <span className="rise rise-4 block">Eine Gemeinschaft.</span>
              </h1>
            </div>
            <div className="md:col-span-5 rise rise-4">
              <p className="text-lg md:text-xl text-ink/80 leading-[1.6] max-w-md">
                Seit {SITE.founded} verbinden wir Menschen durch Sport, Bewegung und Gemeinschaft. Entdecke unsere Abteilungen und finde deinen Platz in der Sportgemeinschaft Schmelz.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/sportarten" className="btn-primary">
                  Sportangebote entdecken
                </Link>
                <Link href="/mitgliedschaft" className="btn-ghost">
                  Kostenloses Probetraining
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="relative mx-auto max-w-[1360px] px-6 md:px-10">
          <div className="relative overflow-hidden rounded-t-[8px]">
            <div className="relative aspect-[21/9] md:aspect-[21/8]">
              <Image
                src="https://images.unsplash.com/photo-1517649763962-0c623066013b?w=2400&q=80&auto=format&fit=crop"
                alt="Gemeinschaftssport, Athletinnen und Athleten in Bewegung"
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-cream/90 via-cream/0 to-cream/0" />
              <div className="absolute inset-0 bg-gradient-to-r from-cream/40 via-transparent to-cream/0" />
            </div>
            <div className="absolute inset-x-0 bottom-0 p-6 md:p-10 flex flex-wrap gap-6 md:gap-10 items-end">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-5xl md:text-6xl text-ink">8</span>
                <span className="text-[11px] uppercase tracking-[0.25em] text-muted max-w-[7rem] leading-relaxed">
                  aktive Abteilungen
                </span>
              </div>
              <div className="flex items-baseline gap-3">
                <span className="font-display text-5xl md:text-6xl text-ink">{2026 - SITE.founded}</span>
                <span className="text-[11px] uppercase tracking-[0.25em] text-muted max-w-[7rem] leading-relaxed">
                  Jahre Vereinsgeschichte
                </span>
              </div>
              <div className="flex items-baseline gap-3">
                <span className="font-display text-5xl md:text-6xl text-ink">500</span>
                <span className="text-[11px] uppercase tracking-[0.25em] text-muted max-w-[8rem] leading-relaxed">
                  Mitglieder aus Schmelz und der Region
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <section className="py-14 border-y border-line/80 bg-paper-2/50 overflow-hidden">
        <div className="marquee font-display text-5xl md:text-7xl text-ink/80 whitespace-nowrap">
          {Array.from({ length: 2 }).map((_, loop) => (
            <div key={loop} className="flex items-center gap-12">
              {SPORTS.map((s) => (
                <span key={`${loop}-${s.slug}`} className="flex items-center gap-12">
                  <span className="italic">{s.name.split(" ")[0]}</span>
                  <span className="text-ocker">·</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* INTRO */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-[1360px] px-6 md:px-10 grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="text-[11px] uppercase tracking-[0.28em] text-ocker-deep">Der Verein</p>
            <h2 className="mt-5 font-display text-5xl md:text-6xl leading-[1] text-ink">
              Breitensport, der eine Gegend zusammenhält.
            </h2>
          </div>
          <div className="md:col-span-7 md:col-start-6 text-ink/80 text-lg leading-[1.75] space-y-6">
            <p>
              Die Sportgemeinschaft Schmelz begann {SITE.founded} mit einer kleinen Gruppe Sportakrobaten. Aus dieser Wurzel ist in über sechs Jahrzehnten ein Verein gewachsen, der heute acht Abteilungen unter einem Dach vereint. Kinder, Jugendliche, Erwachsene und Familien finden hier einen Platz zum Trainieren, Mitmachen und Dazugehören.
            </p>
            <p>
              Wir verstehen uns als Breitensportverein. Nicht Spitze um der Spitze willen, sondern Bewegung für alle, die sich in ihrer Stadt heimisch fühlen wollen. Unsere Übungsleiterinnen und Übungsleiter geben seit Jahrzehnten das weiter, was diesen Verein ausmacht. Sachverstand, Zeit und Verbindung zur Gemeinde.
            </p>
            <div className="pt-4">
              <Link href="/verein" className="link-underline text-ink font-medium">
                Mehr über den Verein und die Geschichte
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SPORTS GRID */}
      <section className="relative py-24 md:py-32 bg-paper">
        <div className="mx-auto max-w-[1360px] px-6 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-ocker-deep">Sportangebote</p>
              <h2 className="mt-5 font-display text-5xl md:text-6xl leading-[1] text-ink max-w-3xl">
                Acht Disziplinen für acht Arten, in Bewegung zu bleiben.
              </h2>
            </div>
            <Link href="/sportarten" className="link-underline text-ink text-base font-medium whitespace-nowrap">
              Alle Abteilungen ansehen
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SPORTS.map((sport, i) => (
              <SportCard key={sport.slug} sport={sport} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="py-24 md:py-32 bg-cream">
        <div className="mx-auto max-w-[1360px] px-6 md:px-10">
          <div className="grid gap-12 md:grid-cols-12">
            <div className="md:col-span-4">
              <p className="text-[11px] uppercase tracking-[0.28em] text-ocker-deep">Mitgliedschaft</p>
              <h2 className="mt-5 font-display text-5xl md:text-6xl leading-[1] text-ink">
                Ein Beitrag, alle Angebote.
              </h2>
              <p className="mt-6 text-ink/70 max-w-md leading-[1.75]">
                Wir halten die Mitgliedschaft einfach. Wer bei der SG Schmelz mitmacht, kann alle Abteilungen nutzen und das Vereinsleben in seiner ganzen Breite erleben.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/mitgliedschaft" className="btn-primary">Mitglied werden</Link>
                <Link href="/kontakt" className="btn-ghost">Fragen stellen</Link>
              </div>
            </div>

            <div className="md:col-span-7 md:col-start-6 grid sm:grid-cols-2 gap-x-10 gap-y-12">
              {BENEFITS.map((b, i) => (
                <div key={b.title} className="relative">
                  <span className="font-display italic text-ocker text-xl">
                    0{i + 1}
                  </span>
                  <h3 className="mt-3 font-display text-2xl text-ink leading-[1.15]">{b.title}</h3>
                  <p className="mt-3 text-ink/70 leading-[1.7]">{b.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TRAINING TIMES PREVIEW */}
      <section className="relative py-24 md:py-32 bg-ink text-paper overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-[0.04]">
          <div className="absolute top-20 left-10 font-display text-[22rem] leading-none italic">
            Training
          </div>
        </div>
        <div className="relative mx-auto max-w-[1360px] px-6 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-ocker">Trainingszeiten</p>
              <h2 className="mt-5 font-display text-5xl md:text-6xl leading-[1] max-w-3xl">
                Komm vorbei. Erstes Training ist kostenlos.
              </h2>
            </div>
            <Link href="/trainingszeiten" className="link-underline text-paper whitespace-nowrap">
              Alle Zeiten ansehen
            </Link>
          </div>

          <div className="divide-y divide-paper/15 border-y border-paper/15">
            {TRAINING.slice(0, 6).map((t, i) => (
              <div key={i} className="grid grid-cols-12 gap-4 py-5 items-baseline">
                <span className="col-span-1 text-paper/50 text-sm">{String(i + 1).padStart(2, "0")}</span>
                <span className="col-span-5 md:col-span-4 font-display text-xl md:text-2xl">{t.sport}</span>
                <span className="col-span-3 md:col-span-3 text-paper/80">{t.day}</span>
                <span className="col-span-3 md:col-span-3 text-paper/80">{t.time}</span>
                <span className="hidden md:block col-span-1 text-paper/50 text-xs text-right">{t.note ?? ""}</span>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-6 md:gap-10 text-sm text-paper/70">
            <p className="uppercase tracking-[0.22em] text-[11px] text-paper/50">Trainingsstätten</p>
            {VENUES.map((v) => (
              <span key={v}>{v}</span>
            ))}
          </div>
        </div>
      </section>

      {/* EVENTS */}
      <section className="py-24 md:py-32 bg-paper">
        <div className="mx-auto max-w-[1360px] px-6 md:px-10 grid gap-10 md:grid-cols-12 items-end">
          <div className="md:col-span-5">
            <p className="text-[11px] uppercase tracking-[0.28em] text-ocker-deep">Aus dem Verein</p>
            <h2 className="mt-5 font-display text-5xl md:text-6xl leading-[1] text-ink">
              Momente, die bleiben.
            </h2>
            <p className="mt-6 text-ink/70 leading-[1.75]">
              Turniere, Vorführungen, Vereinsfeste. Was im Training beginnt, findet im Vereinsleben seinen Rahmen.
            </p>
            <Link href="/veranstaltungen" className="mt-8 inline-block link-underline text-ink">
              Alle Veranstaltungen ansehen
            </Link>
          </div>

          <div className="md:col-span-6 md:col-start-7">
            {EVENTS.map((e) => (
              <article key={e.title} className="group">
                <div className="relative aspect-[16/11] overflow-hidden rounded-[6px]">
                  <Image
                    src={e.image}
                    alt={e.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                  />
                </div>
                <div className="mt-6 flex items-center gap-4 text-xs uppercase tracking-[0.2em] text-muted">
                  <span>{e.date}</span>
                  <span className="inline-block h-[1px] w-6 bg-ink/40" />
                  <span>{e.place}</span>
                </div>
                <h3 className="mt-3 font-display text-3xl md:text-4xl text-ink leading-[1.08]">{e.title}</h3>
                <p className="mt-4 text-ink/70 leading-[1.7] max-w-xl">{e.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 md:py-40 bg-cream">
        <div className="mx-auto max-w-[1100px] px-6 md:px-10 text-center">
          <p className="text-[11px] uppercase tracking-[0.28em] text-ocker-deep">Dein Platz in der SG</p>
          <h2 className="mt-6 font-display text-[clamp(3rem,7vw,6rem)] leading-[0.95] text-ink">
            Ein <span className="italic text-ocker-deep">Probetraining</span>
            <br />
            genügt.
          </h2>
          <p className="mt-8 max-w-xl mx-auto text-ink/70 text-lg leading-[1.7]">
            Komm ohne Anmeldung vorbei. Schau dir an, wie wir trainieren, lerne die Gruppe kennen, und entscheide in Ruhe.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link href="/sportarten" className="btn-primary">Sportart wählen</Link>
            <Link href="/kontakt" className="btn-ghost">Direkt anrufen</Link>
          </div>
        </div>
      </section>
    </>
  );
}
