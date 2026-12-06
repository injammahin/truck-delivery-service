import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { ArrowUpRight, Check, ShieldCheck, Weight, Box, Layers, Ruler } from "lucide-react"
import { fleet } from "@/data"
import { Eyebrow, SplitHeading, Reveal, ease, scrollToId } from "./ui"
import { cn } from "@/lib/utils"

const extra = {
  van: { dims: "10′ × 5.5′ × 6′", tag: "Fastest dispatch", features: ["Same-day ready", "Urban friendly", "Single driver"], desc: "Nimble and quick to dispatch — ideal for parcels, small-business runs and same-day jobs across town." },
  box16: { dims: "16′ × 7.5′ × 7′", tag: "Most versatile", features: ["Ramp included", "Blanket wrap", "2-person option"], desc: "The all-rounder for studio moves, appliance drops and retail restocks with room to spare." },
  box26: { dims: "26′ × 8′ × 8.5′", tag: "Most booked", features: ["Hydraulic liftgate", "Air-ride suspension", "2-person crew"], desc: "Liftgate-equipped and air-ride smooth — built for furniture, B2B freight and white-glove deliveries." },
  semi: { dims: "53′ × 8.5′ × 9′", tag: "Full truckload", features: ["Interstate", "Team drivers", "Reefer available"], desc: "Full-truckload capacity for distribution, interstate lanes and dedicated coast-to-coast runs." },
}
const CYCLE = 7000

export default function Fleet({ onPick }) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const v = fleet[active]
  const x = extra[v.id]

  useEffect(() => {
    if (paused) return
    const t = setTimeout(() => setActive((a) => (a + 1) % fleet.length), CYCLE)
    return () => clearTimeout(t)
  }, [active, paused])

  const book = () => {
    onPick({ vehicle: v.id })
    scrollToId("book")
  }

  return (
    <section id="fleet" className="relative overflow-hidden bg-white py-28 md:py-36">
      <div className="pointer-events-none absolute top-40 -right-40 size-[520px] rounded-full bg-brand/[.06] blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-end gap-8 md:grid-cols-[1.4fr_1fr]">
          <div>
            <Eyebrow>The fleet</Eyebrow>
            <h2 className="mt-5 text-3xl leading-[0.95] font-semibold tracking-[-0.04em] md:text-[2.75rem]">
              <SplitHeading text="The right truck for every load." italic={[2, 3]} />
            </h2>
          </div>
          <Reveal className="md:justify-self-end">
            <p className="max-w-sm text-lg text-ink/60">Late-model, GPS-tracked and inspected every 30 days. Every vehicle is fully insured and driven by vetted pros.</p>
          </Reveal>
        </div>

        {/* Stage */}
        <Reveal className="mt-14">
          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="grid overflow-hidden rounded-[12px] bg-gradient-to-br from-cream via-white to-cream shadow-[0_50px_120px_-60px_rgba(11,26,51,.35)] ring-1 ring-ink/[.06] lg:grid-cols-[.9fr_1.1fr]"
          >
            {/* Details */}
            <div className="relative flex flex-col p-7 md:p-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={v.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.5, ease }}
                  className="flex flex-1 flex-col"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-brand tabular-nums">0{active + 1}</span>
                    <span className="h-px w-8 bg-ink/15" />
                    <span className="rounded-full bg-lime/20 px-3 py-1 text-[11px] font-semibold tracking-wide text-[#2f7a1d]">{x.tag}</span>
                  </div>
                  <h3 className="mt-5 text-3xl font-semibold tracking-[-0.03em] md:text-4xl">{v.name}</h3>
                  <p className="mt-4 max-w-md text-ink/60">{x.desc}</p>

                  <dl className="mt-8 divide-y divide-ink/[.07] border-y border-ink/[.07]">
                    {[
                      [Weight, "Payload", v.payload],
                      [Box, "Cargo space", v.space],
                      [Layers, "Pallets", v.pallets],
                      [Ruler, "Interior (L×W×H)", x.dims],
                    ].map(([Icon, k, val]) => (
                      <div key={k} className="flex items-center justify-between py-3.5">
                        <dt className="flex items-center gap-3 text-sm text-ink/55">
                          <Icon className="size-4 text-brand" /> {k}
                        </dt>
                        <dd className="font-semibold tabular-nums">{val}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {x.features.map((f) => (
                      <span key={f} className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-medium text-ink/70 ring-1 ring-ink/[.08]">
                        <Check className="size-3.5 text-[#3c9a26]" /> {f}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex flex-wrap items-end justify-between gap-5 pt-10">
                    <div>
                      <div className="text-xs text-ink/50">Starting from</div>
                      <div className="text-3xl font-semibold tracking-tight">
                        ${v.rate}
                        <span className="text-base font-medium text-ink/40"> / booking</span>
                      </div>
                    </div>
                    <button onClick={book} className="group flex items-center gap-3 rounded-full bg-brand py-2 pr-2 pl-6 text-sm font-semibold text-white shadow-[0_18px_40px_-14px_rgba(0,75,173,.7)] transition hover:bg-brand-2">
                      Book this vehicle
                      <span className="grid size-9 place-items-center rounded-full bg-lime text-ink transition-transform duration-500 group-hover:rotate-45">
                        <ArrowUpRight className="size-4" />
                      </span>
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Image */}
            <div className="relative min-h-[360px] p-3 md:min-h-[520px] lg:pl-0">
              <div className="relative h-full min-h-[340px] overflow-hidden rounded-[12px] bg-sand">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.img
                    key={v.id}
                    src={v.img}
                    alt={v.name}
                    initial={{ opacity: 0, scale: 1.08, clipPath: "inset(0 0 0 100%)" }}
                    animate={{ opacity: 1, scale: 1, clipPath: "inset(0 0 0 0%)" }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1, ease }}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent" />
                <div className="absolute top-4 left-4 flex items-center gap-2 rounded-full bg-white/90 px-3.5 py-2 text-xs font-semibold shadow-sm backdrop-blur">
                  <ShieldCheck className="size-4 text-brand" /> $100k cargo insured
                </div>
                <div className="absolute right-5 bottom-3 text-[5rem] leading-none font-semibold tracking-[-0.06em] text-white/25 select-none md:text-[6.5rem]">0{active + 1}</div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Selector */}
        <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          {fleet.map((f, i) => {
            const on = i === active
            return (
              <button
                key={f.id}
                onClick={() => setActive(i)}
                className={cn(
                  "group relative flex items-center gap-3 overflow-hidden rounded-[12px] p-2.5 pr-4 text-left ring-1 transition-all duration-300",
                  on ? "bg-white shadow-[0_20px_50px_-25px_rgba(11,26,51,.35)] ring-brand/30" : "bg-cream ring-transparent hover:bg-white hover:ring-ink/10"
                )}
              >
                <span className="relative size-14 shrink-0 overflow-hidden rounded-[12px] bg-sand">
                  <img src={f.img} alt="" className={cn("h-full w-full object-cover transition duration-500", on ? "scale-100" : "scale-110 grayscale-[60%] group-hover:grayscale-0")} />
                </span>
                <span className="min-w-0">
                  <span className={cn("block truncate text-sm font-semibold", on ? "text-ink" : "text-ink/70")}>{f.name}</span>
                  <span className="block text-xs text-ink/45">up to {f.payload}</span>
                </span>
                <span className="absolute inset-x-0 bottom-0 h-[2px]">
                  {on && (
                    <motion.span
                      key={`${f.id}-${paused}`}
                      className="block h-full bg-gradient-to-r from-brand to-lime"
                      initial={{ width: "0%" }}
                      animate={{ width: paused ? "0%" : "100%" }}
                      transition={{ duration: paused ? 0.2 : CYCLE / 1000, ease: "linear" }}
                    />
                  )}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
