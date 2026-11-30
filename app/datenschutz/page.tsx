import { SITE, VORSTAND } from "../lib/data";

export const metadata = { title: "Datenschutz" };

export default function Datenschutz() {
  return (
    <section className="pt-24 pb-16 md:pt-40 md:pb-32">
      <div className="mx-auto max-w-[900px] px-5 md:px-10">
        <p className="text-[11px] uppercase tracking-[0.28em] text-ocker-deep">Rechtliches</p>
        <h1 className="mt-5 font-display text-4xl md:text-6xl leading-[1] text-ink">Datenschutz</h1>

        <div className="mt-10 md:mt-12 space-y-8 md:space-y-10 text-ink/80 text-base md:text-lg leading-[1.7] md:leading-[1.8] break-words">
          <p>
            Der Schutz personenbezogener Daten ist uns wichtig. Diese Erklärung informiert allgemein darüber, wie die {SITE.name} mit Daten umgeht, die im Rahmen dieser Website erhoben werden.
          </p>

          <div>
            <h2 className="font-display text-lg md:text-xl text-ink">Verantwortlich</h2>
            <address className="not-italic mt-3">
              {SITE.name}<br />
              {SITE.address.street}, {SITE.address.zip} {SITE.address.city}<br />
              Vorstand: {VORSTAND.map((v) => v.name).join(", ")}<br />
              E-Mail <a href={`mailto:${SITE.email}`} className="link-underline">{SITE.email}</a>
            </address>
          </div>

          <div>
            <h2 className="font-display text-lg md:text-xl text-ink">Erhebung beim Besuch der Website</h2>
            <p className="mt-3">
              Beim Aufruf dieser Website werden technisch notwendige Daten wie IP-Adresse, Datum, Uhrzeit sowie Angaben zum Browser verarbeitet. Diese Verarbeitung dient dem technischen Betrieb und der Sicherheit der Website.
            </p>
          </div>

          <div>
            <h2 className="font-display text-lg md:text-xl text-ink">Kontaktaufnahme</h2>
            <p className="mt-3">
              Bei einer Kontaktaufnahme per E-Mail oder Telefon werden die angegebenen Daten ausschließlich zur Bearbeitung der Anfrage verarbeitet und nicht an Dritte weitergegeben.
            </p>
          </div>

          <div>
            <h2 className="font-display text-lg md:text-xl text-ink">Rechte der Betroffenen</h2>
            <p className="mt-3">
              Als betroffene Person haben Sie Anspruch auf Auskunft, Berichtigung, Löschung und Einschränkung der Verarbeitung Ihrer Daten. Zudem besteht ein Beschwerderecht bei einer Aufsichtsbehörde.
            </p>
          </div>

          <div>
            <h2 className="font-display text-lg md:text-xl text-ink">Aktualität dieser Erklärung</h2>
            <p className="mt-3">
              Diese Datenschutzerklärung wird fortlaufend geprüft und bei Bedarf angepasst. Konkrete Angaben zu eingesetzten Diensten, Analyse-Tools oder Cookies werden ergänzt, sobald solche Anwendungen in Betrieb genommen werden.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
