export type Sport = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  details: string[];
  leader?: string;
  externalUrl?: string;
  image: string;
  imageAlt: string;
  trainingHints?: string[];
  category: "Kampfsport" | "Bewegung" | "Outdoor" | "Wasser" | "Rückschlag";
};

export const SITE = {
  name: "Sportgemeinschaft Schmelz e. V.",
  short: "SG Schmelz",
  founded: 1963,
  members: "ca. 500",
  address: {
    street: "Robert-Koch-Straße 85",
    zip: "66839",
    city: "Schmelz",
    region: "Saarland",
  },
  phone: "06887 888666",
  mobile: "0175 7575850",
  email: "sg-schmelz@t-online.de",
  legacyUrl: "https://www.sg-schmelz.de/",
  register: "VR 3072, Amtsgericht Lebach",
};

export const VORSTAND = [
  { role: "Präsident", name: "Thomas Klein", note: "Mitglied seit 1983" },
  { role: "Stellvertretende Vorsitzende", name: "Stefanie Meier" },
  { role: "Kassiererin", name: "Simone Ames" },
];

export const SPORTS: Sport[] = [
  {
    slug: "badminton",
    name: "Badminton",
    tagline: "Präzision. Tempo. Raum.",
    description:
      "Ein Spiel aus Reaktion und Technik. Wer Badminton bei uns entdeckt, trainiert Schnelligkeit, Übersicht und Spielfreude in einer offenen Trainingsgruppe.",
    details: [
      "Spielbetrieb für Einsteiger und Fortgeschrittene",
      "Doppel, Einzel und freies Spiel",
      "Schläger und Bälle zum Ausleihen beim Probetraining",
    ],
    leader: "Uwe Ott",
    externalUrl: "https://www.sg-schmelz.de/badminton.htm",
    image:
      "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=1600&q=80&auto=format&fit=crop",
    imageAlt: "Rückschlagsport auf Sandplatz, dynamische Bewegung",
    category: "Rückschlag",
  },
  {
    slug: "kinderturnen",
    name: "Eltern-Kind-Turnen & Kinderturnen",
    tagline: "Erste Bewegung, erste Gemeinschaft.",
    description:
      "Spielerisches Bewegen in einer vertrauten Halle. Die Jüngsten erleben hier Rollen, Hüpfen, Klettern und entdecken, wie gut sich Sport im Verein anfühlt.",
    details: [
      "Für Kleinkinder gemeinsam mit einem Elternteil",
      "Grob- und feinmotorische Förderung im Spiel",
      "Jahreszeitliche Themen und kleine Vorführungen",
    ],
    leader: "Maike Hoffmann",
    image:
      "https://images.unsplash.com/photo-1547347298-4074fc3086f0?w=1600&q=80&auto=format&fit=crop",
    imageAlt: "Jugendliche in der Halle, Teamsport und Bewegung",
    category: "Bewegung",
  },
  {
    slug: "easy-fit",
    name: "Easy Fit",
    tagline: "Fitness mit Haltung.",
    description:
      "Kraft, Beweglichkeit und Ausdauer in einer wöchentlichen Runde. Easy Fit ist ein Mix aus Gymnastik, Kräftigung und Mobilität für Erwachsene aller Altersstufen.",
    details: [
      "Ganzkörpertraining mit und ohne Kleingeräten",
      "Rücken, Mitte und Beweglichkeit im Fokus",
      "Offene Gruppe für Einsteigerinnen und Erfahrene",
    ],
    leader: "Isabelle Kirsch",
    image:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=1600&q=80&auto=format&fit=crop",
    imageAlt: "Gruppe beim Gymnastiktraining in heller Halle",
    category: "Bewegung",
  },
  {
    slug: "bogenschiessen",
    name: "Bogenschießen",
    tagline: "Atem. Ziel. Lösung.",
    description:
      "Ein Sport, der innere Ruhe und körperliche Präzision verbindet. Unsere Abteilung hat ein eigenes Außengelände im Sommer und wechselt im Winter in die Halle.",
    details: [
      "Trainingsangebot für Schülerinnen und Schüler ab Grundschulalter",
      "Erwachsene mit und ohne Vorerfahrung",
      "Vereinseigenes Bogenschießgelände im Industriegebiet Ost",
    ],
    leader: "Hans Werner Hoffmann",
    externalUrl: "https://sg-schmelz-bogensport.de/",
    image:
      "https://images.unsplash.com/photo-1485727749690-d091e8284ef3?w=1600&q=80&auto=format&fit=crop",
    imageAlt: "Haltung, Balance und Konzentration als Grundlage des Sports",
    trainingHints: ["Winter in der Halle", "Sommer auf dem Außengelände"],
    category: "Outdoor",
  },
  {
    slug: "tauchen",
    name: "Tauchen",
    tagline: "Unten wird es still.",
    description:
      "Die Tauchabteilung bringt eine selten gesehene Welt in den Verein. Gemeinschaftliche Ausbildungen, Tauchgänge und Reisen stehen im Mittelpunkt.",
    details: [
      "Ausbildung und Fortbildung im Tauchsport",
      "Gemeinsame Tauchgänge innerhalb der Abteilung",
      "Regelmäßige Treffen und Austausch",
    ],
    externalUrl: "https://taucheninschmelz.de/",
    image:
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1600&q=80&auto=format&fit=crop",
    imageAlt: "Taucher im klaren blauen Wasser",
    category: "Wasser",
  },
  {
    slug: "ju-jutsu",
    name: "Ju-Jutsu",
    tagline: "Haltung, Technik, Verantwortung.",
    description:
      "Ju-Jutsu verbindet Selbstverteidigung mit Disziplin und körperlicher Entwicklung. Unsere Abteilung trainiert in festen Gruppen mit klarem Aufbau.",
    details: [
      "Grundtechniken, Partnerübungen und Prüfungen",
      "Selbstverteidigung mit Respekt und Kontrolle",
      "Offene Gruppen für Einsteiger",
    ],
    leader: "Frank Engstler",
    externalUrl: "https://www.sg-schmelz.de/jujutzu.htm",
    image:
      "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=1600&q=80&auto=format&fit=crop",
    imageAlt: "Zwei Kampfsportler beim Training",
    category: "Kampfsport",
  },
  {
    slug: "kendo",
    name: "Kendo",
    tagline: "Der Weg des Schwertes.",
    description:
      "Kendo ist traditionelle japanische Fechtkunst. Unsere Gruppe pflegt diese Kampfkunst mit Ernst, Konzentration und einem starken Gemeinschaftsgefühl.",
    details: [
      "Traditionelles Shinai-Training",
      "Technik, Etikette und Konzentration",
      "Verbindung von körperlicher und mentaler Arbeit",
    ],
    externalUrl: "https://www.facebook.com/kendo.schmelz/",
    image:
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1600&q=80&auto=format&fit=crop",
    imageAlt: "Kampfsportler in traditioneller Pose",
    category: "Kampfsport",
  },
  {
    slug: "judo",
    name: "Judo",
    tagline: "Fallen, stehen, weitermachen.",
    description:
      "Judo prägt Körper und Charakter. Unsere Abteilung trainiert Kinder und Jugendliche, nimmt an Turnieren teil und veranstaltet jährlich das Osterhasenturnier.",
    details: [
      "Technik, Fallschule und Randori",
      "Teilnahme an saarländischen Turnieren",
      "Eigenes Osterhasenturnier mit über 130 Kindern",
    ],
    leader: "Isabelle Kirsch",
    externalUrl: "https://www.sg-schmelz.de/judo.htm",
    image:
      "https://images.unsplash.com/photo-1555597673-b21d5c935865?w=1600&q=80&auto=format&fit=crop",
    imageAlt: "Judoka beim Griff auf der Matte",
    category: "Kampfsport",
  },
];

export const TRAINING = [
  { sport: "Kinderturnen", day: "Montag", time: "16:30 bis 17:30" },
  { sport: "Ju-Jutsu", day: "Montag", time: "19:00 bis 21:00" },
  { sport: "Judo", day: "Mittwoch", time: "17:30 bis 21:00" },
  { sport: "Bogenschießen", day: "Mittwoch", time: "18:30 bis 21:00", note: "Wintersaison, Halle" },
  { sport: "Easy Fit", day: "Mittwoch", time: "19:30 bis 21:00" },
  { sport: "Judo", day: "Freitag", time: "17:00 bis 21:00" },
  { sport: "Bogenschießen (Schüler)", day: "Samstag", time: "12:00 bis 17:00", note: "Wintersaison" },
  { sport: "Bogenschießen (Erwachsene)", day: "Samstag", time: "17:00 bis 19:00", note: "Wintersaison" },
];

export const VENUES = [
  "Kettlerhalle Schmelz",
  "Kettlerschule Schmelz",
  "Schulturnhalle Michelbach",
  "Bogenschießgelände im Industriegebiet Ost",
];

export const EVENTS = [
  {
    title: "Judo Osterhasenturnier 2026",
    date: "29. März 2026",
    place: "Schmelz",
    body:
      "134 teilnehmende Kinder aus dem gesamten Saarland. Sieben Platzierungen für die Sportgemeinschaft Schmelz. Organisation durch zahlreiche ehrenamtliche Helferinnen und Helfer.",
    image:
      "https://images.unsplash.com/photo-1555597673-b21d5c935865?w=1600&q=80&auto=format&fit=crop",
  },
];

export const BENEFITS = [
  {
    title: "Acht Abteilungen, ein Beitrag",
    body:
      "Mit einer Mitgliedschaft stehen alle Angebote offen. Von Kinderturnen bis Kendo. Für eine Familie wie für eine einzelne Person.",
  },
  {
    title: "Kostenloses Probetraining",
    body:
      "In jeder Abteilung ist ein Probetraining möglich. Ohne Anmeldung, ohne Verpflichtung. Einfach mitbringen, was gebraucht wird, und mittrainieren.",
  },
  {
    title: "Familienangebote",
    body:
      "Besondere Konditionen für Familien. Bewegung und Vereinsleben für alle Generationen unter einem Dach.",
  },
  {
    title: "Engagierte Übungsleiter",
    body:
      "Hinter jeder Abteilung stehen Menschen mit Erfahrung, Zeit und Haltung. Das spürt man im Training und darüber hinaus.",
  },
];
