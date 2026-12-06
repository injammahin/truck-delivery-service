import { useMemo, useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { ArrowUpRight, Check, Minus, Sparkles } from "lucide-react"
import PageHero, { HeroStats } from "@/components/site/PageHero"
import Fleet from "@/components/site/Fleet"
import { CTA } from "@/components/site/Sections"
import { Eyebrow, SplitHeading, Reveal, ease } from "@/components/site/ui"
import { fleet, media } from "@/data"
import { navigate } from "@/lib/router"
import { cn } from "@/lib/utils"

const lbs = { van: 3500, box16: 6000, box26: 10000, semi: 45000 }
const pal = { van: 2, box16: 6, box26: 12, semi: 26 }
const rows = [
  ["Payload", (f) => f.payload],
  ["Cargo space", (f) => f.space],
  ["Pallet capacity", (f) => f.pallets],
  ["Hydraulic liftgate", (f) => f.id === "box26" || f.id === "box16"],
  ["Two-person crew", (f) => f.id !== "van"],
  ["Interstate lanes", (f) => f.id === "semi" || f.id === "box26"],
  ["Same-day dispatch", () => true],
  ["Live GPS tracking", () => true],
  ["Starting price", (f) => `$${f.rate}`],
]

export default function FleetPage({ onPick }) {
  const [weight, setWeight] = useState(2500)
  const [pallets, setPallets] = useState(3)
  const rec = useMemo(() => fleet.find((f) => lbs[f.id] >= weight && pal[f.id] >= pallets) || fleet[fleet.length - 1], [weight, pallets])

  const book = (vehicle) => {
    onPick({ vehicle })
    navigate("/book")
  }

  return (
    <>
      <PageHero
        crumb="Fleet"
        eyebrow="Late-model · GPS-tracked · inspected monthly"
        title="A fleet sized for"
        italic="every load."
        sub="Cargo vans to 53′ dry vans — every vehicle is insured, maintained to DOT standards and driven by vetted professionals."
        image={media.sunset}
      >
        <HeroStats items={[["4", "Vehicle classes"], ["1,200+", "Trucks on the road"], ["45k lb", "Max payload"], ["30 days", "Inspection cycle"]]} />
      </PageHero>

      <Fleet onPick={onPick} />

      {/* Recommender */}
      <section className="bg-cream py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
          <div>
            <Eyebrow>Not sure which truck?</Eyebrow>
            <h2 className="mt-5 text-3xl leading-[1] font-semibold tracking-[-0.04em] md:text-[2.75rem]">
              <SplitHeading text="Tell us the load. We’ll pick the truck." italic={[5, 6]} />
            </h2>
            <p className="mt-6 max-w-md text-ink/60">Drag the sliders — we’ll match the most efficient vehicle so you never pay for space you don’t need.</p>
          </div>

          <Reveal>
            <div className="rounded-[12px] bg-white p-6 ring-1 ring-ink/[.06] shadow-[0_40px_100px_-60px_rgba(11,26,51,.45)] md:p-8">
              <Slider label="Total weight" value={weight} unit="lb" min={100} max={45000} step={100} onChange={setWeight} />
              <div className="mt-7">
                <Slider label="Pallets / large items" value={pallets} unit="" min={0} max={26} step={1} onChange={setPallets} />
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={rec.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.4, ease }}
                  className="mt-8 flex items-center gap-4 rounded-[12px] bg-gradient-to-br from-brand to-[#0a3a85] p-4 text-white"
                >
                  <img src={rec.img} alt="" className="size-20 shrink-0 rounded-[12px] object-cover" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 text-xs text-white/70">
                      <Sparkles className="size-3.5 text-lime" /> Recommended for you
                    </div>
                    <div className="mt-0.5 text-xl font-semibold tracking-tight">{rec.name}</div>
                    <div className="text-xs text-white/60">Up to {rec.payload} · {rec.pallets} pallets · from ${rec.rate}</div>
                  </div>
                  <button onClick={() => book(rec.id)} className="grid size-11 shrink-0 place-items-center rounded-full bg-lime text-ink transition hover:rotate-45" aria-label={`Book ${rec.name}`}>
                    <ArrowUpRight className="size-5" />
                  </button>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Comparison */}
      <section className="bg-white py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Eyebrow>Compare</Eyebrow>
          <h2 className="mt-5 text-3xl leading-[1] font-semibold tracking-[-0.04em] md:text-[2.75rem]">
            <SplitHeading text="Side by side." italic={[2]} />
          </h2>
          <Reveal className="mt-12">
            <div className="overflow-x-auto rounded-[12px] ring-1 ring-ink/[.07]">
              <table className="w-full min-w-[760px] text-left text-sm">
                <thead>
                  <tr className="bg-cream">
                    <th className="w-[24%] p-5 font-medium text-ink/50">Specification</th>
                    {fleet.map((f) => (
                      <th key={f.id} className={cn("p-5", rec.id === f.id && "bg-brand/[.06]")}>
                        <img src={f.img} alt="" className="mb-3 h-24 w-full rounded-[12px] object-cover" />
                        <div className="font-semibold">{f.name}</div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink/[.06]">
                  {rows.map(([label, get]) => (
                    <tr key={label} className="transition hover:bg-cream/60">
                      <td className="p-5 text-ink/55">{label}</td>
                      {fleet.map((f) => {
                        const v = get(f)
                        return (
                          <td key={f.id} className={cn("p-5 font-medium", rec.id === f.id && "bg-brand/[.04]")}>
                            {v === true ? <Check className="size-4 text-[#3c9a26]" strokeWidth={3} /> : v === false ? <Minus className="size-4 text-ink/25" /> : v}
                          </td>
                        )
                      })}
                    </tr>
                  ))}
                  <tr>
                    <td className="p-5" />
                    {fleet.map((f) => (
                      <td key={f.id} className={cn("p-5", rec.id === f.id && "bg-brand/[.04]")}>
                        <button onClick={() => book(f.id)} className={cn("w-full rounded-full py-2.5 text-xs font-semibold transition", rec.id === f.id ? "bg-brand text-white hover:bg-brand-2" : "bg-cream ring-1 ring-ink/10 hover:bg-white")}>
                          Book {f.name.split(" ").slice(-1)[0].toLowerCase()}
                        </button>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      <CTA />
    </>
  )
}

function Slider({ label, value, unit, min, max, step, onChange }) {
  const pct = ((value - min) / (max - min)) * 100
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <span className="text-xs font-semibold tracking-wider text-ink/50 uppercase">{label}</span>
        <span className="text-2xl font-semibold tabular-nums">
          {value.toLocaleString()} <span className="text-sm text-ink/40">{unit}</span>
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(+e.target.value)}
        className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-full"
        style={{ background: `linear-gradient(90deg,#004bad,#7ed956 ${pct}%,rgba(11,26,51,.1) ${pct}%)` }}
      />
    </div>
  )
}
