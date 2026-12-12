export interface CannaCupDate {
  month: string
  date: string
  note?: string
  cancelled?: boolean
}

export const cannaCup2027Dates: CannaCupDate[] = [
  { month: "Jan", date: "08.01.2027", note: "Ausnahme – eine Woche später" },
  { month: "Feb", date: "05.02.2027" },
  { month: "Mär", date: "05.03.2027" },
  { month: "Apr", date: "02.04.2027" },
  { month: "Mai", date: "07.05.2027" },
  { month: "Jun", date: "04.06.2027", note: "entfällt – Mary Jane Berlin", cancelled: true },
  { month: "Jul", date: "02.07.2027" },
  { month: "Aug", date: "06.08.2027" },
  { month: "Sep", date: "03.09.2027" },
  { month: "Okt", date: "01.10.2027" },
  { month: "Nov", date: "05.11.2027" },
  { month: "Dez", date: "03.12.2027" },
]

export const recurringEvents = {
  dhv: {
    id: "dhv-treffen",
    eyebrow: "Jeden 3. Donnerstag im Monat",
    title: "DHV-Ortsgruppe Kassel",
    nextDateLabel: "Do, 17. Dezember 2026 · ab 19:00 Uhr",
    badge: "Eintritt frei · Kein Vorwissen nötig",
    description:
      "Offenes Treffen der DHV-Ortsgruppe Kassel im Haze & Chill Café. Gemeinsam ins Jahresende – Austausch über Drogenpolitik, Cannabis-Normalisierung, Aufklärung und Aktionen in Kassel.",
    flyerSrc: "/images/events/dhv-treffen-17-dezember-2026.png",
    flyerAlt:
      "Flyer: Kassel braucht dich! Offenes Treffen der DHV-Ortsgruppe Kassel am Donnerstag, 17. Dezember 2026 ab 19:00 Uhr im Haze & Chill Café Kassel.",
    dhvUrl: "https://www.dhvkassel.de/veranstaltungen/dhv-treffen-17-dezember-2026/",
  },
  livingSoil: {
    id: "living-soil-canna-cup-2027",
    eyebrow: "Jeden 1. Freitag im Monat",
    title: "Kasseler Canna-Cup 2027 · Living Soil Event",
    nextDateLabel: "Start 2027: Fr, 08. Januar 2027 · ab 20:00 Uhr",
    badge: "Haze & Chill Café × Living Soil Crew",
    description:
      "Die monatliche Community-Challenge mit der Living Soil Crew: spannende Challenges, starkes Netzwerk, attraktive Preise und alle Termine für 2027 auf einen Blick.",
    flyerSrc: "/images/events/canna-cup-termine-2027.jpg",
    flyerAlt:
      "Flyer: Haze & Chill Café × Living Soil Crew präsentieren Kasseler Canna-Cup – Jeden ersten Freitag im Monat, Termine 2027 ab 20:00 Uhr.",
    dhvUrl: "https://www.dhvkassel.de/veranstaltungen/kasseler-canna-cup-termine-2027/",
  },
} as const
