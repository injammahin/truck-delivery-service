import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { Search, MapPin, CheckCircle2, Clock3, Truck, ArrowUpRight, Warehouse, XCircle } from "lucide-react"
import PageHero from "@/components/site/PageHero"
import Coverage from "@/components/site/Coverage"
import { CTA } from "@/components/site/Sections"
import { Eyebrow, SplitHeading, Reveal, ease } from "@/components/site/ui"
import { hubs, zipRegions, media } from "@/data"
import { navigate } from "@/lib/router"

function checkZip(zip) {
  if (!/^\d{5}$/.test(zip)) return { error: "Enter a valid 5-digit US ZIP code." }
  if (/^(99[5-9]|96[7-8])/.test(zip)) return { remote: true, zip } // AK / HI
  const [city, state, extraMiles] = zipRegions[zip[0]]
  const hub = hubs.find((h) => h.city === city)
  const miles = extraMiles + (+zip.slice(1, 3) % 60) + 6
  const sameDay = miles < 120
  return { zip, hub: { ...hub, state }, miles, sameDay, pickup: sameDay ? hub.pickup : "Next business day" }
}

export default function CoveragePage({ onPick }) {
  const [zip, setZip] = useState("")
  const [res, setRes] = useState(null)

  const check = (e) => {
    e.preventDefault()
    setRes(checkZip(zip))
  }

  return (
    <>
      <PageHero
        crumb="Coverage"
        eyebrow="All 48 contiguous states"
        title="Freight coverage across"
        italic="all 48 states."
        sub="28 hubs and 3,400+ vetted drivers keep your pickup window short — wherever your freight starts and ends."
        image={media.highway}
        tall
      />

      {/* ZIP checker overlapping banner */}
      <section className="relative z-10 -mt-12 -mb-12 px-5 sm:px-8">
        <Reveal className="mx-auto max-w-3xl">
          <div className="rounded-[12px] bg-white p-2 ring-1 ring-ink/[.06] shadow-[0_50px_120px_-40px_rgba(11,26,51,.45)]">
            <form onSubmit={check} className="flex flex-col gap-2 rounded-[12px] bg-cream p-2 sm:flex-row">
              <label className="flex flex-1 items-center gap-3 rounded-[12px] bg-white px-4 ring-1 ring-ink/[.06] focus-within:ring-brand">
                <MapPin className="size-5 text-brand" />
                <span className="flex flex-1 flex-col py-2.5">
                  <span className="text-[10px] font-semibold tracking-wider text-ink/45 uppercase">Check your ZIP code</span>
                  <input value={zip} onChange={(e) => setZip(e.target.value.replace(/\D/g, "").slice(0, 5))} inputMode="numeric" placeholder="e.g. 75201" className="bg-transparent text-lg font-semibold outline-none placeholder:font-normal placeholder:text-ink/30" />
                </span>
              </label>
              <button className="flex items-center justify-center gap-2 rounded-[12px] bg-brand px-8 py-4 text-sm font-semibold text-white transition hover:bg-brand-2">
                <Search className="size-4" /> Check coverage
              </button>
            </form>

            <AnimatePresence mode="wait">
              {res && (
                <motion.div key={JSON.stringify(res)} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.45, ease }} className="overflow-hidden">
                  <div className="p-5 md:p-6">
                    {res.error ? (
                      <p className="flex items-center gap-2 text-sm text-red-500"><XCircle className="size-4" /> {res.error}</p>
                    ) : res.remote ? (
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <div>
                          <div className="font-semibold">{res.zip} is outside the contiguous US</div>
                          <p className="text-sm text-ink/55">Alaska & Hawaii are served by request through our freight desk.</p>
                        </div>
                        <a href="tel:+18005550148" className="rounded-full bg-cream px-5 py-2.5 text-sm font-semibold ring-1 ring-ink/10">Call (800) 555-0148</a>
                      </div>
                    ) : (
                      <div className="grid gap-5 md:grid-cols-[1fr_auto] md:items-center">
                        <div>
                          <div className="flex items-center gap-2 text-lg font-semibold">
                            <CheckCircle2 className="size-5 text-[#3c9a26]" /> Yes — we deliver to {res.zip}
                          </div>
                          <div className="mt-3 grid gap-3 text-sm sm:grid-cols-3">
                            <Info icon={Warehouse} k="Nearest hub" v={`${res.hub.city}, ${res.hub.state}`} />
                            <Info icon={Truck} k="Distance to hub" v={`~${res.miles} mi`} />
                            <Info icon={Clock3} k="Earliest pickup" v={res.pickup} />
                          </div>
                        </div>
                        <button
                          onClick={() => {
                            onPick({ to: res.zip })
                            navigate("/book")
                          }}
                          className="group flex items-center gap-3 justify-self-start rounded-full bg-brand py-2 pr-2 pl-6 text-sm font-semibold text-white hover:bg-brand-2"
                        >
                          Book to {res.zip}
                          <span className="grid size-9 place-items-center rounded-full bg-lime text-ink transition-transform group-hover:rotate-45">
                            <ArrowUpRight className="size-4" />
                          </span>
                        </button>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </section>

      <Coverage />

      {/* Hub directory */}
      <section className="bg-white py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-end gap-6 md:grid-cols-2">
            <div>
              <Eyebrow>Hub network</Eyebrow>
              <h2 className="mt-5 text-3xl leading-[1] font-semibold tracking-[-0.04em] md:text-[2.75rem]">
                <SplitHeading text="Hubs close to every customer." italic={[3, 4]} />
              </h2>
            </div>
            <div className="md:justify-self-end">
              <HeroStatsLight />
            </div>
          </div>
          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {hubs.map((h, i) => (
              <Reveal key={h.city} delay={(i % 4) * 0.05}>
                <div className="group rounded-[12px] bg-cream p-5 ring-1 ring-transparent transition hover:-translate-y-1 hover:bg-white hover:ring-ink/[.08] hover:shadow-[0_24px_50px_-24px_rgba(11,26,51,.3)]">
                  <div className="flex items-center justify-between">
                    <span className="grid size-10 place-items-center rounded-[12px] bg-white text-brand ring-1 ring-ink/[.06] group-hover:bg-brand group-hover:text-white">
                      <Warehouse className="size-4" />
                    </span>
                    <span className="rounded-full bg-lime/20 px-2.5 py-1 text-[11px] font-semibold text-[#2f7a1d]">Pickup {h.pickup}</span>
                  </div>
                  <div className="mt-5 text-lg font-semibold tracking-tight">
                    {h.city}, <span className="text-ink/45">{h.state}</span>
                  </div>
                  <div className="text-sm text-ink/50">{h.lanes} active lanes</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  )
}

function Info({ icon: Icon, k, v }) {
  return (
    <div className="rounded-[12px] bg-cream p-3">
      <div className="flex items-center gap-1.5 text-xs text-ink/50"><Icon className="size-3.5 text-brand" /> {k}</div>
      <div className="mt-1 font-semibold">{v}</div>
    </div>
  )
}

function HeroStatsLight() {
  return (
    <div className="flex gap-8">
      {[["28", "Hubs"], ["480+", "Active lanes"], ["< 4 hrs", "Avg. pickup"]].map(([a, b]) => (
        <div key={b}>
          <div className="text-3xl font-semibold tracking-tight text-brand">{a}</div>
          <div className="text-xs text-ink/50">{b}</div>
        </div>
      ))}
    </div>
  )
}
