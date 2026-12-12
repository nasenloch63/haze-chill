import type { Metadata } from "next"
import Image from "next/image"
import { ArrowUpRight, Calendar, Clock3, MapPin } from "lucide-react"
import { PageHero, RouteCta, SectionHeading } from "@/components/sections"
import { Button } from "@/components/ui/button"
import { cannaCup2027Dates, recurringEvents } from "@/data/events"
import { formattedAddress } from "@/data/site-config"

export const metadata: Metadata = {
  title: "Events & Termine",
  description:
    "Alle regelmäßigen Termine im Haze & Chill Café Kassel: Jeden 1. Freitag Living Soil Event (Kasseler Canna-Cup 2027) und jeden 3. Donnerstag DHV-Ortsgruppe Kassel (nächstes Treffen: 17.12.2026).",
}

export default function EventsPage() {
  const { dhv, livingSoil } = recurringEvents

  return (
    <>
      <PageHero
        eyebrow="Events & Termine"
        title="Community. Termine. Kassel."
        copy={`Regelmäßige Abende im Haze & Chill Café (${formattedAddress}): Jeden 3. Donnerstag mit dem Deutschen Hanfverband und jeden 1. Freitag mit der Living Soil Crew.`}
      />

      <section className="px-4 py-16 md:px-8 md:py-24">
        <div className="mx-auto flex max-w-7xl flex-col gap-16">
          {/* DHV Kassel – 17.12.2026 & Jeden 3. Donnerstag */}
          <article
            id="dhv-treffen"
            className="grid items-start gap-8 rounded-3xl border border-primary/35 bg-card p-6 md:grid-cols-[380px_1fr] md:gap-10 md:p-10"
          >
            <a
              href={dhv.flyerSrc}
              target="_blank"
              rel="noopener noreferrer"
              className="group overflow-hidden rounded-2xl border border-border bg-black/50"
            >
              <Image
                src={dhv.flyerSrc}
                alt={dhv.flyerAlt}
                width={1120}
                height={1400}
                priority
                className="h-auto w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </a>

            <div className="flex flex-col gap-6">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-widest">
                <span className="rounded-full border border-primary/50 bg-primary/10 px-3 py-1.5 text-primary">
                  {dhv.eyebrow}
                </span>
                <span className="rounded-full border border-border px-3 py-1.5 text-muted-foreground">
                  {dhv.badge}
                </span>
              </div>

              <h2 className="text-3xl font-black tracking-tight md:text-5xl">{dhv.title}</h2>
              <p className="text-base leading-7 text-muted-foreground md:text-lg">{dhv.description}</p>

              <div className="grid gap-3 rounded-2xl border border-border bg-background/60 p-5 text-sm sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <Calendar className="mt-0.5 size-5 shrink-0 text-primary" />
                  <div>
                    <p className="font-semibold text-foreground">Nächstes Treffen</p>
                    <p className="text-muted-foreground">{dhv.nextDateLabel}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-primary" />
                  <div>
                    <p className="font-semibold text-foreground">Location</p>
                    <p className="text-muted-foreground">{formattedAddress}</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Button
                  nativeButton={false}
                  render={<a href={dhv.dhvUrl} target="_blank" rel="noopener noreferrer" />}
                >
                  Infos auf dhvkassel.de
                  <ArrowUpRight data-icon="inline-end" />
                </Button>
                <RouteCta />
              </div>
            </div>
          </article>

          {/* Living Soil Event / Kasseler Canna-Cup 2027 – Jeden 1. Freitag */}
          <article
            id="living-soil-2027"
            className="grid items-start gap-8 rounded-3xl border border-border bg-card p-6 md:grid-cols-[380px_1fr] md:gap-10 md:p-10"
          >
            <a
              href={livingSoil.flyerSrc}
              target="_blank"
              rel="noopener noreferrer"
              className="group overflow-hidden rounded-2xl border border-border bg-black/50"
            >
              <Image
                src={livingSoil.flyerSrc}
                alt={livingSoil.flyerAlt}
                width={768}
                height={1024}
                className="h-auto w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </a>

            <div className="flex flex-col gap-6">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-widest">
                <span className="rounded-full border border-primary/50 bg-primary/10 px-3 py-1.5 text-primary">
                  {livingSoil.eyebrow}
                </span>
                <span className="rounded-full border border-border px-3 py-1.5 text-muted-foreground">
                  {livingSoil.badge}
                </span>
              </div>

              <h2 className="text-3xl font-black tracking-tight md:text-5xl">{livingSoil.title}</h2>
              <p className="text-base leading-7 text-muted-foreground md:text-lg">{livingSoil.description}</p>

              <div className="grid gap-3 rounded-2xl border border-border bg-background/60 p-5 text-sm sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <Clock3 className="mt-0.5 size-5 shrink-0 text-primary" />
                  <div>
                    <p className="font-semibold text-foreground">Rhythmus &amp; Beginn</p>
                    <p className="text-muted-foreground">Jeden 1. Freitag im Monat · ab 20:00 Uhr</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-primary" />
                  <div>
                    <p className="font-semibold text-foreground">Location</p>
                    <p className="text-muted-foreground">{formattedAddress}</p>
                  </div>
                </div>
              </div>

              <div>
                <SectionHeading eyebrow="Kalender" title="Termine 2027" />
                <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
                  {cannaCup2027Dates.map((item) => (
                    <div
                      key={item.month}
                      className={`rounded-xl border p-3 text-sm ${
                        item.cancelled
                          ? "border-destructive/40 bg-destructive/10"
                          : "border-border bg-background/60"
                      }`}
                    >
                      <p className="font-mono text-xs uppercase tracking-wider text-primary">{item.month}</p>
                      <p
                        className={`mt-1 font-mono font-semibold ${
                          item.cancelled ? "line-through text-muted-foreground" : "text-foreground"
                        }`}
                      >
                        {item.date}
                      </p>
                      {item.note && (
                        <p className="mt-1 text-xs leading-snug text-muted-foreground">{item.note}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Button
                  variant="outline"
                  nativeButton={false}
                  render={<a href={livingSoil.dhvUrl} target="_blank" rel="noopener noreferrer" />}
                >
                  Termine auf dhvkassel.de
                  <ArrowUpRight data-icon="inline-end" />
                </Button>
                <RouteCta />
              </div>
            </div>
          </article>
        </div>
      </section>
    </>
  )
}
