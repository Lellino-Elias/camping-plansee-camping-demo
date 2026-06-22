import type { CampsiteConfig } from "../types";

const IMG = "/campsites/camping-plansee";

const campingPlansee: CampsiteConfig = {
  name: "Camping Sennalpe",
  shortName: "Sennalpe",
  slug: "camping-plansee",
  ort: "Breitenwang am Plansee",
  region: "Tirol",
  brandKind: "Camping am Plansee",
  see: "Plansee",
  regionLong: "Naturparkregion Reutte · Tirol · Österreich",

  heroVariant: "center",

  claim: "Wo der Plansee am stillsten ist",
  claimEmphasis: "am stillsten",
  emailDetail: "euer Badestrand mit Liegewiese direkt am Plansee",
  intro:
    "Am ruhigen Ende des Plansees, gleich hinter der Liegewiese, findest du großzügige Stell- und Zeltplätze direkt am türkisen Bergwasser — das ganze Jahr über und mit dem Badestrand vor der Tür.",

  statement: {
    text: "Direkt hinter der Liegewiese beginnt der Plansee — und dein Urlaub.",
    emphasis: "hinter der Liegewiese",
  },

  pillars: [
    {
      title: "Idylle am Ende des Sees",
      text: "Der Platz liegt unmittelbar hinter der Liegewiese, wo der Plansee am stillsten in die Berge ausläuft.",
      image: { src: `${IMG}/gallery-0fac17b3a4.webp`, alt: "Panoramablick von den Bergen auf das ruhige Ende des Plansees mit Camping Sennalpe" },
    },
    {
      title: "Liegewiese & Badestrand",
      text: "Vom Stellplatz sind es nur Schritte über die Liegewiese in den klaren, türkisen Bergsee.",
      image: { src: `${IMG}/activity-613672417c.webp`, alt: "Sandiger Badestrand am türkisen Plansee mit Bergpanorama" },
    },
    {
      title: "Strandbuffet Seeblick",
      text: "Im Strandbuffet Seeblick gibt es Snacks, Kaffee und den täglichen Bedarf — direkt am Platz.",
      image: { src: `${IMG}/gallery-d93782d29a.webp`, alt: "Strandbuffet Kiosk Seeblick am Camping Sennalpe" },
    },
  ],

  usps: [
    "Liegewiese & Badestrand",
    "Das ganze Jahr geöffnet",
    "Strandbuffet Seeblick",
    "Gratis WLAN",
    "Kinderspielplatz",
    "Hunde willkommen",
  ],

  trust: {
    heading: "Klares Wasser, kurze Wege, viel Ruhe",
    headingEmphasis: "viel Ruhe",
    intro:
      "Am ruhigen Ende des Plansees campst du direkt hinter der Liegewiese: Wohnwagen, Mobile Homes und Zelte sind das ganze Jahr willkommen, Badestrand und Strandbuffet liegen vor der Tür.",
  },

  awards: [],

  hero: {
    aerial: { src: `${IMG}/gallery-9a938112aa.webp`, alt: "Luftaufnahme des türkisen Plansees zwischen den Tiroler Bergen" },
  },

  breather: {
    image: { src: `${IMG}/gallery-2c3f47b693.webp`, alt: "Abendlicht über dem Plansee" },
    line: "Abendlicht legt sich golden über den Plansee.",
  },

  camping: {
    heading: "Camping Sennalpe am Plansee",
    intro:
      "Idyllisch am Ende des Sees, unmittelbar hinter Liegewiese und Badestrand — großzügige Stell- und Zeltplätze für Wohnwagen, Mobile Homes und Zelte, das ganze Jahr geöffnet.",
    features: [
      {
        title: "Stellplätze am Bergsee",
        text: "Großzügige, terrassierte Plätze mit Blick auf das türkise Wasser und die umliegenden Berge.",
        image: { src: `${IMG}/gallery-040e59b529.webp`, alt: "Terrassierte Campingplätze am türkisen Plansee" },
      },
      {
        title: "Zelt & Wohnwagen",
        text: "Ob Zelt, Wohnwagen oder Wohnmobil — auf dem weiten Areal findet jede Art von Camping ihren Platz.",
        image: { src: `${IMG}/gallery-41594ce27f.webp`, alt: "Camping Sennalpe am Plansee aus der Luft – Wohnwagen und Zelte auf dem weitläufigen Gelände" },
      },
      {
        title: "Mobile Homes willkommen",
        text: "Auch Mobile Homes sind das ganze Jahr über willkommen — mitten in der Tiroler Bergwelt am Plansee.",
        image: { src: `${IMG}/gallery-2f232abbec.webp`, alt: "Camping Seespitz am Plansee aus der Luft – Stellplätze und Wohnwagen in der Sommersonne" },
      },
      {
        title: "Baden im Bergsee",
        text: "Der klare Plansee lädt den ganzen Sommer zum Schwimmen, Planschen und Sonnen am Strand ein.",
        image: { src: `${IMG}/gallery-6c5ed3ac03.webp`, alt: "Badende am Strand des Plansees im Sommer" },
      },
      {
        title: "Hütten & Ferienhäuser",
        text: "Wer es komfortabler mag: im Camping-Plansee-Areal stehen Hütten und Ferienhäuser in Tiroler Naturholzbauweise bereit.",
        image: { src: `${IMG}/accommodation-d3f89ec03e.webp`, alt: "Ferienhaus in Tiroler Holzbauweise mit Bergblick am Camping Plansee" },
      },
      {
        title: "Mittendrin am Wasser",
        text: "Liegewiese, Hütten und der See liegen direkt vor dem Platz — näher kommst du dem Wasser kaum.",
        image: { src: `${IMG}/activity-60ba4a518a.webp`, alt: "Blick über Liegewiese und Hütten zum Plansee" },
      },
    ],
  },

  aktivitaeten: {
    heading: "Rund um den Plansee",
    intro:
      "Auf 1000 m Seehöhe liegt der Plansee ideal für Wasser, Berge und Ausflüge — vom Vorzelt bis zu den Königsschlössern ist alles nah.",
    items: [
      {
        title: "Rad & Mountainbike",
        text: "Der Panoramaweg führt hoch über dem türkisen Wasser rund um den Plansee — ideal für Rad und MTB.",
        image: { src: `${IMG}/hero-04e3d24baa.webp`, alt: "Mountainbiker auf dem Panoramaweg über dem Plansee" },
      },
      {
        title: "Wandern überm See",
        text: "Auf 1000 m Seehöhe starten Wanderungen direkt vom Platz hinauf zu Gipfeln mit Blick über den See.",
        image: { src: `${IMG}/gallery-e77b3898fa.webp`, alt: "Wanderin über dem Plansee im Morgenlicht" },
      },
      {
        title: "Schifffahrt am Plansee",
        text: "Mit dem Ausflugsschiff gleitest du über Plansee und Heiterwanger See durch die Bergkulisse.",
        image: { src: `${IMG}/gallery-15f1819f97.webp`, alt: "Ausflugsschiff auf dem Plansee" },
      },
      {
        title: "Highline 179",
        text: "Eine der längsten Hängebrücken der Welt spannt sich nahe der Burgenwelt Ehrenberg über das Tal.",
        image: { src: `${IMG}/gallery-bcb5f57d88.webp`, alt: "Hängebrücke Highline 179 bei Reutte" },
      },
      {
        title: "Burgenwelt Ehrenberg",
        text: "Die mächtige Burgruine thront über dem Außerfern — Geschichte zum Erleben für Groß und Klein.",
        image: { src: `${IMG}/gallery-685bd3c539.webp`, alt: "Burgruine Ehrenberg über dem Tal" },
      },
      {
        title: "Königsschlösser",
        text: "Schloss Neuschwanstein und Linderhof liegen im benachbarten Allgäu — ein Tagesausflug genügt.",
        image: { src: `${IMG}/gallery-bcde95a79c.webp`, alt: "Schloss Neuschwanstein im benachbarten Allgäu" },
      },
    ],
  },

  anreise: {
    heading: "Dein Weg an den Plansee",
    modes: [
      {
        title: "Mit dem Auto",
        text: "Über Reutte und die Fernpassstraße erreichst du den Plansee — aus Tirol (A12 / Fernpass) wie aus Richtung Garmisch gut beschildert.",
      },
      {
        title: "Mit der Bahn",
        text: "Der Bahnhof Reutte in Tirol liegt rund 10 km entfernt, weiter geht es mit dem Planseebus oder dem Taxi bis an den See.",
      },
      {
        title: "Bus & Taxi",
        text: "Mit dem Planseebus (mit Aktivcard kostenlos) und dem Taxi Uso bist du bequem rund um den See unterwegs.",
      },
    ],
  },

  galerie: {
    heading: "Tage am Plansee",
    headingEmphasis: "Plansee",
    intro:
      "Vom Stellplatz am Wasser bis zur Einkehr auf der Alm — ein paar Eindrücke rund um den Platz und den See.",
    tag: "Das ganze Jahr geöffnet",
    moreCount: 24,
    images: [
      { src: `${IMG}/accommodation-46f0d82114.webp`, alt: "Ferienhaus in Tiroler Holzbauweise am Camping Plansee mit Bergblick und Terrasse" },
      { src: `${IMG}/gallery-e32b6e4ef6.webp`, alt: "Restaurant Musteralpe mit weidenden Kühen am Plansee" },
      { src: `${IMG}/gallery-3fff679fc2.webp`, alt: "Morgenstimmung über dem Plansee" },
      { src: `${IMG}/gallery-72f07740f1.webp`, alt: "Gravelbiker auf dem Panoramaweg über dem Plansee in der Tiroler Bergwelt" },
    ],
  },

  booking: {
    heading: "Sichere dir deinen Platz am See",
    headingEmphasis: "deinen Platz am See",
    intro:
      "Wähle Zeitraum und Personen — wir melden uns persönlich mit deiner Verfügbarkeit am Camping Sennalpe.",
    pricesArePlaceholder: false,
    priceNote:
      "Stellplatz € 16–20/Nacht inkl. Müllgebühr · pro Erwachsenem € 12, Kind (3–15 J.) € 8, bis 3 J. frei · Strompauschale € 6 (5 kWh) · Kurtaxe € 3/Tag · Preise lt. Preisliste, bitte bestätigen.",
    highlight: {
      title: "Direkt am Badestrand",
      text: "Von der Liegewiese sind es nur wenige Schritte ins klare Wasser des Plansees.",
    },
    categories: [
      { id: "stellplatz", label: "Stellplatz", perNight: 16, perExtraGuest: 12 },
      { id: "huette", label: "Hütte (Seespitz)", perNight: 64 },
    ],
  },

  kontakt: {
    coords: { lat: 47.485396, lng: 10.835755 },
    tel: "+43 5672 78115",
    telHref: "tel:+43567278115",
    mail: "sennalpe@plansee-tirol.at",
    adresse: "Am Plansee · 6600 Breitenwang · Tirol",
  },

  languages: ["DE"],

  nav: [
    { label: "Camping", href: "#camping", children: [
      { label: "Stellplätze", href: "#camping" },
      { label: "Lage am See", href: "#camping" },
    ]},
    { label: "Aktiv & Umgebung", href: "#aktivitaeten" },
    { label: "Galerie", href: "#galerie" },
    { label: "Preise & Anreise", href: "#booking", children: [
      { label: "Preise", href: "#booking" },
      { label: "Anreise", href: "#anreise" },
    ]},
  ],
};

export default campingPlansee;
