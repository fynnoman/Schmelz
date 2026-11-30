import Link from "next/link";
import { SITE, SPORTS } from "../lib/data";

export function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto max-w-[1360px] px-5 md:px-10 py-14 md:py-20">
        <div className="grid gap-10 md:gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-3xl md:text-5xl leading-[1.08] md:leading-[1.05]">
              Komm vorbei.
              <br />
              <span className="text-ocker">Trainier mit uns.</span>
            </p>
            <p className="mt-5 md:mt-6 max-w-sm text-paper/80 text-sm md:text-base leading-[1.65]">
              Ein kostenloses Probetraining ist in jeder Abteilung möglich. Schreib uns, ruf an, oder bring einfach Sportzeug mit.
            </p>
            <div className="mt-6 md:mt-8 flex flex-wrap gap-3">
              <Link
                href="/mitgliedschaft"
                className="inline-flex items-center gap-2 bg-paper text-ink px-5 py-3 rounded-full font-medium hover:bg-ocker hover:text-ink transition-colors"
              >
                Mitglied werden
              </Link>
              <Link
                href="/kontakt"
                className="inline-flex items-center gap-2 border border-paper/40 text-paper px-5 py-3 rounded-full font-medium hover:bg-paper/10 transition-colors"
              >
                Kontakt aufnehmen
              </Link>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="text-[11px] md:text-xs uppercase tracking-[0.22em] md:tracking-[0.25em] text-paper/60">Sportarten</p>
            <ul className="mt-4 md:mt-5 space-y-2 md:space-y-2.5 text-paper/90 text-sm md:text-base">
              {SPORTS.map((s) => (
                <li key={s.slug}>
                  <Link href={`/sportarten/${s.slug}`} className="hover:text-ocker transition-colors">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="text-[11px] md:text-xs uppercase tracking-[0.22em] md:tracking-[0.25em] text-paper/60">Verein</p>
            <ul className="mt-4 md:mt-5 space-y-2 md:space-y-2.5 text-paper/90 text-sm md:text-base">
              <li><Link href="/verein" className="hover:text-ocker transition-colors">Über uns</Link></li>
              <li><Link href="/trainingszeiten" className="hover:text-ocker transition-colors">Trainingszeiten</Link></li>
              <li><Link href="/veranstaltungen" className="hover:text-ocker transition-colors">Veranstaltungen</Link></li>
              <li><Link href="/mitgliedschaft" className="hover:text-ocker transition-colors">Mitgliedschaft</Link></li>
              <li><Link href="/impressum" className="hover:text-ocker transition-colors">Impressum</Link></li>
              <li><Link href="/datenschutz" className="hover:text-ocker transition-colors">Datenschutz</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="text-[11px] md:text-xs uppercase tracking-[0.22em] md:tracking-[0.25em] text-paper/60">Kontakt</p>
            <address className="not-italic mt-4 md:mt-5 space-y-2 md:space-y-2.5 text-paper/90 text-sm leading-relaxed">
              <p>{SITE.name}</p>
              <p>{SITE.address.street}<br />{SITE.address.zip} {SITE.address.city}</p>
              <p>
                <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="hover:text-ocker transition-colors">{SITE.phone}</a>
                <br />
                <a href={`mailto:${SITE.email}`} className="hover:text-ocker transition-colors">{SITE.email}</a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-12 md:mt-16 pt-6 md:pt-8 border-t border-paper/15 flex flex-col md:flex-row gap-3 md:gap-4 items-start md:items-center justify-between text-[11px] md:text-xs text-paper/50">
          <p>© 2026 {SITE.name}. Alle Rechte vorbehalten.</p>
          <p>{SITE.register}</p>
        </div>
      </div>
    </footer>
  );
}
