import { motion } from "motion/react"
import { CalendarCheck, UserCheck, Radar, FileSignature, ShieldCheck, Clock3, BadgeDollarSign, MessageSquareText, RefreshCcw, Leaf, Check } from "lucide-react"
import PageHero, { HeroStats } from "@/components/site/PageHero"
import { FAQ, CTA } from "@/components/site/Sections"
import { Eyebrow, SplitHeading, Reveal, ease } from "@/components/site/ui"
import { media, faqs } from "@/data"

const steps = [
  { icon: CalendarCheck, title: "Book in 60 seconds", img: media.handover, text: "Choose a service and vehicle, enter pickup and drop-off, then pick a guaranteed 2-hour window. Your all-in price updates live — no hidden fees.", points: ["Instant all-in quote", "Calendar invite & booking ID", "Nothing to pay until pickup"] },
  { icon: UserCheck, title: "Matched & dispatched", img: media.movers, text: "Our dispatch engine assigns the right truck and a vetted, insured driver from the nearest hub — usually within two hours of booking.", points: ["Background-checked drivers", "Right-sized vehicle for your load", "Driver details sent by text"] },
  { icon: Radar, title: "Track every mile", img: media.highway, text: "Follow your freight live with GPS pings every 30 seconds, temperature and door sensors, and a direct line to your driver.", points: ["Live map & ETA", "Text alert 30 min before arrival", "Sensor alerts for reefer loads"] },
  { icon: FileSignature, title: "Delivered & signed", img: media.courier, text: "Your driver arrives inside the window, places the freight where you need it and captures photo proof and an e-signature.", points: ["Photo proof of delivery", "E-signature & instant receipt", "Rate your driver in one tap"] },
]

const guarantees = [
  [Clock3, "On-time guarantee", "Late beyond your window? Your next delivery is on us."],
  [ShieldCheck, "$100k cargo cover", "Every load insured by default — upgrade to $250k anytime."],
  [BadgeDollarSign, "All-in pricing", "Fuel, tolls and handling included. What you see is what you pay."],
  [RefreshCcw, "Free rescheduling", "Change your window up to 12 hours before — no fee."],
  [MessageSquareText, "Real humans, 24/7", "Dispatch answers in under 2 minutes, day or night."],
  [Leaf, "Lower-carbon routing", "EPA SmartWay partner with optimised, fuller loads."],
]

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        crumb="How it works"
        eyebrow="Simple, transparent, guaranteed"
        title="Booked to delivered,"
        italic="in four quiet steps."
        sub="We’ve stripped the friction out of freight. Here’s exactly what happens after you hit “Confirm booking”."
        image={media.courier}
      >
        <HeroStats items={[["60 sec", "To book"], ["< 2 hrs", "Driver assigned"], ["30 sec", "GPS updates"], ["99.2%", "On-time"]]} />
      </PageHero>

      {/* Steps timeline */}
      <section className="relative bg-cream py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="relative">
            <div className="absolute top-0 bottom-0 left-[27px] hidden w-px bg-gradient-to-b from-brand via-lime to-transparent md:block" />
            <div className="space-y-16 md:space-y-24">
              {steps.map((s, i) => (
                <div key={s.title} className="relative grid gap-8 md:grid-cols-[56px_1fr_1fr] md:gap-12">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 260, damping: 18 }}
                    className="relative z-10 hidden size-14 place-items-center rounded-full bg-brand text-white shadow-[0_0_0_8px_#f3f6fb] md:grid"
                  >
                    <s.icon className="size-6" />
                  </motion.div>
                  <Reveal className="md:pt-2">
                    <div className="text-sm font-semibold text-brand">Step 0{i + 1}</div>
                    <h3 className="mt-2 text-2xl font-semibold tracking-[-0.02em] md:text-[1.75rem]">{s.title}</h3>
                    <p className="mt-4 max-w-md text-ink/60">{s.text}</p>
                    <ul className="mt-6 space-y-2.5">
                      {s.points.map((p) => (
                        <li key={p} className="flex items-center gap-2.5 text-sm text-ink/75">
                          <span className="grid size-5 place-items-center rounded-full bg-lime/25 text-[#2f7a1d]">
                            <Check className="size-3" strokeWidth={3} />
                          </span>
                          {p}
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                  <Reveal delay={0.1}>
                    <div className="group relative h-[280px] overflow-hidden rounded-[12px] md:h-[340px]">
                      <img src={s.img} alt={s.title} loading="lazy" className="h-full w-full object-cover transition duration-[1.4s] ease-out group-hover:scale-105" />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent" />
                      <span className="absolute bottom-3 left-5 text-[4rem] leading-none font-semibold tracking-[-0.06em] text-white/30">0{i + 1}</span>
                    </div>
                  </Reveal>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Guarantees */}
      <section className="bg-white py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <Eyebrow>Our promise</Eyebrow>
            <h2 className="mt-5 text-3xl leading-[1] font-semibold tracking-[-0.04em] md:text-[2.75rem]">
              <SplitHeading text="Guarantees, not fine print." italic={[2, 3]} />
            </h2>
          </div>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {guarantees.map(([Icon, t, d], i) => (
              <Reveal key={t} delay={(i % 3) * 0.06}>
                <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.3, ease }} className="h-full rounded-[12px] bg-cream p-7 ring-1 ring-transparent transition hover:bg-white hover:ring-ink/[.08] hover:shadow-[0_30px_60px_-30px_rgba(11,26,51,.3)]">
                  <span className="grid size-12 place-items-center rounded-[12px] bg-gradient-to-br from-brand to-[#0a3a85] text-white">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="mt-6 text-xl font-semibold tracking-tight">{t}</h3>
                  <p className="mt-2 text-sm text-ink/60">{d}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FAQ padTop items={faqs.filter((f) => ["Booking", "Tracking"].includes(f.c)).slice(0, 6)} />
      <CTA />
    </>
  )
}
