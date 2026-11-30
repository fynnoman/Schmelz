import { SITE, VORSTAND } from "../lib/data";

export const metadata = { title: "Impressum" };

export default function Impressum() {
  return (
    <section className="pt-24 pb-16 md:pt-40 md:pb-32">
      <div className="mx-auto max-w-[900px] px-5 md:px-10">
        <p className="text-[11px] uppercase tracking-[0.28em] text-ocker-deep">Rechtliches</p>
        <h1 className="mt-5 font-display text-4xl md:text-6xl leading-[1] text-ink">Impressum</h1>

        <div className="mt-10 md:mt-12 space-y-8 md:space-y-10 text-ink/80 text-base md:text-lg leading-[1.7] md:leading-[1.8] break-words">
          <div>
            <h2 className="font-display text-lg md:text-xl text-ink">Verantwortlich</h2>
            <address className="not-italic mt-3">
              {SITE.name}<br />
              {SITE.address.street}<br />
              {SITE.address.zip} {SITE.address.city}
            </address>
            <p className="mt-3">
              Telefon{" "}
              <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="link-underline">
                {SITE.phone}
              </a>
              <br />
              E-Mail{" "}
              <a href={`mailto:${SITE.email}`} className="link-underline">
                {SITE.email}
              </a>
            </p>
          </div>

          <div>
            <h2 className="font-display text-lg md:text-xl text-ink">Vertretungsberechtigter Vorstand</h2>
            <ul className="mt-3 space-y-1">
              {VORSTAND.map((v) => (
                <li key={v.name}>
                  {v.role}: {v.name}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-lg md:text-xl text-ink">Vereinsregister</h2>
            <p className="mt-3">{SITE.register}</p>
          </div>

          <div>
            <h2 className="font-display text-lg md:text-xl text-ink">Verantwortlich für den Inhalt</h2>
            <p className="mt-3">
              {VORSTAND[0].name}, {SITE.address.street}, {SITE.address.zip} {SITE.address.city}
            </p>
          </div>

          <div>
            <h2 className="font-display text-lg md:text-xl text-ink">Haftungshinweis</h2>
            <p className="mt-3">
              Trotz sorgfältiger inhaltlicher Kontrolle übernehmen wir keine Haftung für die Inhalte externer Links. Für den Inhalt der verlinkten Seiten sind ausschließlich deren Betreiber verantwortlich.
            </p>
          </div>

          <div>
            <h2 className="font-display text-lg md:text-xl text-ink">Hinweis zu Bildrechten</h2>
            <p className="mt-3">
              Verwendete Bilder dienen der redaktionellen Darstellung des Vereins und seiner Abteilungen. Originalbilder aus dem Vereinsleben werden sukzessive ergänzt.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
