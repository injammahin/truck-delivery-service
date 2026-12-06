import { motion } from "motion/react"
import { ArrowUpRight, Check, Clock3, Tag } from "lucide-react"
import PageHero, { HeroStats } from "@/components/site/PageHero"
import { Process, CTA } from "@/components/site/Sections"
import { Eyebrow, SplitHeading, Reveal } from "@/components/site/ui"
import { media } from "@/data"
import { navigate } from "@/lib/router"

const details = [
  { id: "standard", title: "Scheduled Delivery", img: media.handover, from: 149, eta: "1–3 days", tag: "Most booked", text: "Pick a guaranteed 2-hour appointment window and we arrive inside it — every time. Ideal for retail restocks, B2B drops and residential deliveries.", points: ["Guaranteed 2-hour window", "Text alert 30 min before arrival", "Photo proof & e-signature", "Free reschedule up to 12h before"] },
  { id: "expedited", title: "Expedited Same-Day", img: media.mountain, from: 229, eta: "Same day", tag: "Under 6 hrs", text: "Hot-shot dispatch when it simply can’t wait. A dedicated truck is assigned in minutes and runs direct — no stops, no consolidation.", points: ["Dispatch in under 30 minutes", "Direct, non-stop routing", "Live GPS every 30 seconds", "Available in all 48 states"] },
  { id: "white", title: "White-Glove", img: media.movers, from: 199, eta: "2–4 days", tag: "Room of choice", text: "Two-person crews who carry it inside, unbox, assemble and take the packaging away. The delivery your customers will remember.", points: ["Two-person trained crew", "Blanket wrap & floor protection", "Assembly & debris removal", "Room-of-choice placement"] },
  { id: "reefer", title: "Refrigerated", img: media.highway, from: 289, eta: "1–3 days", tag: "−20°F to 70°F", text: "Temperature-controlled reefers with sensor logs every five minutes, so perishables and pharma arrive exactly as they left.", points: ["Continuous temperature logging", "Pre-cooled trailers", "Door-open sensor alerts", "FSMA compliant handling"] },
  { id: "standard", title: "Full Truckload", img: media.dusk, from: 489, eta: "1–5 days", tag: "53′ dry van", text: "A dedicated 53′ trailer for big moves, distribution runs and interstate lanes — with team drivers for coast-to-coast speed.", points: ["Up to 26 pallets / 45,000 lb", "Team drivers available", "Dedicated, sealed trailer", "Recurring lane pricing"] },
  { id: "standard", title: "Warehousing & Cross-dock", img: media.aisles, from: 99, eta: "Flexible", tag: "28 hubs", text: "Short-term storage, cross-docking and final-mile from a single dashboard — so inventory moves the moment you need it.", points: ["Secure, monitored storage", "Cross-dock in under 24 hrs", "Inventory visibility online", "Final-mile from the same hub"] },
]

export default function ServicesPage({ onPick }) {
  const book = (service) => {
    onPick({ service })
    navigate("/book")
  }
  return (
    <>
      <PageHero
        crumb="Services"
        eyebrow="Everything we move"
        title="Delivery services built"
        italic="around your schedule."
        sub="From a single sofa to a 53′ trailer of retail stock — every service includes live tracking, photo proof of delivery and a guaranteed window."
        image={media.parcels}
      >
        <HeroStats items={[["6", "Core services"], ["48", "States served"], ["99.2%", "On-time arrival"], ["$100k", "Cargo insured"]]} />
      </PageHero>

      <section className="bg-cream py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-3xl">
            <Eyebrow>Our services</Eyebrow>
            <h2 className="mt-5 text-3xl leading-[1] font-semibold tracking-[-0.04em] md:text-[2.75rem]">
              <SplitHeading text="Choose the right service for every load." italic={[4, 5]} />
            </h2>
          </div>

          <div className="mt-16 space-y-6">
            {details.map((d, i) => (
              <Reveal key={d.title}>
                <article className={`grid overflow-hidden rounded-[12px] bg-white ring-1 ring-ink/[.06] shadow-[0_40px_100px_-60px_rgba(11,26,51,.4)] lg:grid-cols-2 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
                  <div className="group relative min-h-[300px] overflow-hidden lg:min-h-[440px]">
                    <img src={d.img} alt={d.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-[1.4s] ease-out group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent" />
                    <span className="absolute top-5 left-5 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-semibold backdrop-blur">{d.tag}</span>
                    <span className="absolute right-6 bottom-2 text-[5rem] leading-none font-semibold tracking-[-0.06em] text-white/25">0{i + 1}</span>
                  </div>
                  <div className="flex flex-col p-8 md:p-12">
                    <h3 className="text-2xl font-semibold tracking-[-0.02em] md:text-[1.75rem]">{d.title}</h3>
                    <p className="mt-4 max-w-lg text-ink/60">{d.text}</p>
                    <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                      {d.points.map((p) => (
                        <li key={p} className="flex items-start gap-2.5 text-sm text-ink/75">
                          <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-lime/25 text-[#2f7a1d]">
                            <Check className="size-3" strokeWidth={3} />
                          </span>
                          {p}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-10 flex flex-wrap items-center justify-between gap-5 border-t border-ink/[.07] pt-7 lg:mt-auto">
                      <div className="flex gap-8">
                        <div>
                          <div className="flex items-center gap-1.5 text-xs text-ink/50"><Tag className="size-3.5" /> From</div>
                          <div className="text-2xl font-semibold tracking-tight">${d.from}</div>
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5 text-xs text-ink/50"><Clock3 className="size-3.5" /> Transit</div>
                          <div className="text-2xl font-semibold tracking-tight">{d.eta}</div>
                        </div>
                      </div>
                      <motion.button whileTap={{ scale: 0.97 }} onClick={() => book(d.id)} className="group flex items-center gap-3 rounded-full bg-brand py-2 pr-2 pl-6 text-sm font-semibold text-white shadow-[0_18px_40px_-14px_rgba(0,75,173,.7)] transition hover:bg-brand-2">
                        Book {d.title.split(" ")[0].toLowerCase() === "full" ? "a truckload" : "this service"}
                        <span className="grid size-9 place-items-center rounded-full bg-lime text-ink transition-transform duration-500 group-hover:rotate-45">
                          <ArrowUpRight className="size-4" />
                        </span>
                      </motion.button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Process />
      <CTA />
    </>
  )
}

