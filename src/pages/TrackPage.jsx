import { useEffect, useRef, useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { toast } from "sonner"
import { Search, Package, Truck, MapPin, CalendarClock, Phone, XCircle, CheckCircle2, Circle, ArrowUpRight, Inbox, Gauge } from "lucide-react"
import PageHero from "@/components/site/PageHero"
import { mountTruckScene } from "@/components/site/TruckScene"
import { TruckFallbackScene } from "@/components/site/TruckIllustration"
import ErrorBoundary from "@/components/site/ErrorBoundary"
import { CTA } from "@/components/site/Sections"
import { Eyebrow, Reveal, ease } from "@/components/site/ui"
import { media, zipRegions } from "@/data"
import { getTracking, getBookings, cancelBooking } from "@/lib/bookings"
import { navigate, useRoute } from "@/lib/router"
import { cn } from "@/lib/utils"

const cityOf = (zip) => {
  const r = zipRegions[String(zip || "")[0]]
  return r ? `${r[0]}, ${r[1]}` : zip
}

function useBookings() {
  const [list, setList] = useState(getBookings)
  useEffect(() => {
    const on = () => setList(getBookings())
    window.addEventListener("bb-bookings", on)
    window.addEventListener("storage", on)
    return () => {
      window.removeEventListener("bb-bookings", on)
      window.removeEventListener("storage", on)
    }
  }, [])
  return list
}

export default function TrackPage() {
  const { query } = useRoute()
  const bookings = useBookings()
  const [input, setInput] = useState(query.id || "")
  const id = (query.id || "").toUpperCase()
  const t = id ? getTracking(id) : null // recomputed whenever bookings change

  useEffect(() => setInput(query.id || ""), [query.id])

  const submit = (e) => {
    e.preventDefault()
    const v = input.trim().toUpperCase()
    if (!v) return toast.error("Enter a booking ID")
    navigate(`/track?id=${v}`)
  }

  const cancel = (bid) => {
    cancelBooking(bid)
    toast.success(`Booking ${bid} cancelled`)
  }

  return (
    <>
      <PageHero
        crumb="Track"
        eyebrow="Live GPS · updated every 30 seconds"
        title="Where’s my"
        italic="delivery?"
        sub="Enter your booking ID to see live status, your appointment window and every step from pickup to signature."
        image={media.dusk}
        tall
      />

      <section className="relative z-10 -mt-12 px-5 sm:px-8">
        <Reveal className="mx-auto max-w-3xl">
          <div className="rounded-[12px] bg-white p-2 ring-1 ring-ink/[.06] shadow-[0_50px_120px_-40px_rgba(11,26,51,.45)]">
          <form onSubmit={submit} className="flex flex-col gap-2 sm:flex-row">
            <label className="flex flex-1 items-center gap-3 rounded-[12px] bg-cream px-4">
              <Package className="size-5 text-brand" />
              <span className="flex flex-1 flex-col py-2.5">
                <span className="text-[10px] font-semibold tracking-wider text-ink/45 uppercase">Booking ID</span>
                <input value={input} onChange={(e) => setInput(e.target.value.toUpperCase())} placeholder="e.g. BB-48213" className="bg-transparent text-base font-semibold outline-none placeholder:font-normal placeholder:text-ink/30" />
              </span>
            </label>
            <button className="flex items-center justify-center gap-2 rounded-[12px] bg-brand px-8 py-4 text-sm font-semibold text-white transition hover:bg-brand-2">
              <Search className="size-4" /> Track shipment
            </button>
          </form>
          </div>
        </Reveal>
      </section>

      <section className="bg-cream py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <AnimatePresence mode="wait">
            {id && !t && (
              <motion.div key="nf" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mx-auto max-w-xl rounded-[12px] bg-white p-10 text-center ring-1 ring-ink/[.06]">
                <span className="mx-auto grid size-14 place-items-center rounded-full bg-red-50 text-red-500"><XCircle className="size-6" /></span>
                <h3 className="mt-5 text-xl font-semibold">We couldn’t find {id}</h3>
                <p className="mt-2 text-sm text-ink/55">Check the ID in your confirmation email, or call dispatch on (800) 555-0148.</p>
              </motion.div>
            )}
            {t && <Result key={id} t={t} onCancel={cancel} />}
          </AnimatePresence>

          <MyBookings list={bookings} active={id} onCancel={cancel} />
        </div>
      </section>

      <CTA />
    </>
  )
}

function Result({ t, onCancel }) {
  const b = t.booking
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.5, ease }} className="grid gap-5 lg:grid-cols-[1.1fr_1fr]">
      <div className="rounded-[12px] bg-white p-6 ring-1 ring-ink/[.06] md:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="text-xs text-ink/45">Booking {b.id}{b.demo && " · demo"}</div>
            <div className="mt-1 flex items-center gap-2 text-2xl font-semibold tracking-tight">
              {!t.cancelled && t.stage < 4 && <span className="pulse-dot relative size-2 rounded-full bg-emerald-500 text-emerald-500" />}
              {t.status}
            </div>
          </div>
          <span className={cn("rounded-full px-3 py-1.5 text-xs font-semibold", t.cancelled ? "bg-red-50 text-red-600" : "bg-lime/25 text-[#2f7a1d]")}>
            {t.cancelled ? "Cancelled" : `${t.progress}% complete`}
          </span>
        </div>

        <div className="mt-6 flex items-center justify-between text-sm">
          <div>
            <div className="font-semibold">{cityOf(b.from.zip)}</div>
            <div className="text-xs text-ink/50">{b.from.zip}</div>
          </div>
          <div className="text-right">
            <div className="font-semibold">{cityOf(b.to.zip)}</div>
            <div className="text-xs text-ink/50">{b.to.zip}</div>
          </div>
        </div>
        <div className="relative mt-3 h-1.5 rounded-full bg-ink/10">
          <motion.div initial={{ width: 0 }} animate={{ width: `${t.progress}%` }} transition={{ duration: 1.2, ease }} className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-brand to-lime" />
          <motion.div initial={{ left: 0 }} animate={{ left: `${t.progress}%` }} transition={{ duration: 1.2, ease }} className="absolute top-1/2 grid size-6 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-lime text-ink shadow-md">
            <Truck className="size-3" />
          </motion.div>
        </div>

        <div className="mt-7 grid gap-3 sm:grid-cols-3">
          {[
            [CalendarClock, "Appointment", t.appointment],
            [Truck, "Vehicle", t.vehicle.name],
            [Package, "Service", t.service.title],
          ].map(([Icon, k, v]) => (
            <div key={k} className="rounded-[12px] bg-cream p-3.5">
              <div className="flex items-center gap-1.5 text-xs text-ink/50"><Icon className="size-3.5 text-brand" /> {k}</div>
              <div className="mt-1 text-sm font-semibold">{v}</div>
            </div>
          ))}
        </div>

        <ol className="mt-8">
          {t.steps.map((s, i) => (
            <motion.li key={s.key} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.07, ease }} className="relative flex gap-4 pb-6 last:pb-0">
              {i < t.steps.length - 1 && <span className={cn("absolute top-6 left-[11px] h-[calc(100%-20px)] w-px", s.done && t.steps[i + 1].done ? "bg-brand" : "bg-ink/10")} />}
              {s.done ? (
                <CheckCircle2 className={cn("relative size-6 shrink-0", s.current ? "text-[#3c9a26]" : "text-brand")} />
              ) : (
                <Circle className="relative size-6 shrink-0 text-ink/20" />
              )}
              <div className="-mt-0.5">
                <div className={cn("text-sm font-semibold", !s.done && "text-ink/40")}>{s.title}</div>
                <div className="text-xs text-ink/50">{s.place} · {s.time}</div>
              </div>
            </motion.li>
          ))}
        </ol>

        <div className="mt-8 flex flex-wrap gap-2 border-t border-ink/[.07] pt-6">
          <a href="tel:+18005550148" className="flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-2">
            <Phone className="size-4" /> Call dispatch
          </a>
          {!b.demo && !t.cancelled && t.stage < 3 && (
            <button onClick={() => onCancel(b.id)} className="rounded-full bg-cream px-5 py-2.5 text-sm font-semibold ring-1 ring-ink/10 hover:bg-red-50 hover:text-red-600">
              Cancel booking
            </button>
          )}
        </div>
      </div>

      <ErrorBoundary
        fallback={
          <div className="relative min-h-[380px] overflow-hidden rounded-[12px] bg-cream ring-1 ring-ink/[.06]">
            <TruckFallbackScene moving={!t.cancelled && t.stage >= 2 && t.stage < 4} />
          </div>
        }
      >
        <LiveView t={t} />
      </ErrorBoundary>
    </motion.div>
  )
}

function LiveView({ t }) {
  const ref = useRef(null)
  const [fallback, setFallback] = useState(false)
  useEffect(() => mountTruckScene(ref.current, { onFallback: () => setFallback(true) }), [])
  const moving = !t.cancelled && t.stage >= 2 && t.stage < 4
  return (
    <div ref={ref} className="relative min-h-[380px] overflow-hidden rounded-[12px] bg-cream ring-1 ring-ink/[.06]">
      {fallback && <TruckFallbackScene moving={moving} />}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(120%_80%_at_50%_40%,transparent_55%,rgba(243,246,251,.9))]" />
      <div className="absolute top-4 left-4 z-10 flex items-center gap-2 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-semibold shadow-lg ring-1 ring-ink/5 backdrop-blur">
        <span className={cn("relative size-2 rounded-full", moving ? "pulse-dot bg-emerald-500 text-emerald-500" : "bg-ink/30")} />
        {moving ? "Live · on the road" : t.cancelled ? "Cancelled" : t.stage >= 4 ? "Delivered" : "Awaiting pickup"}
      </div>
      {moving && (
        <div className="absolute top-4 right-4 z-10 flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-semibold shadow-lg ring-1 ring-ink/5 backdrop-blur">
          <Gauge className="size-3.5 text-brand" /> 61 mph
        </div>
      )}
      <div className="absolute inset-x-4 bottom-4 z-10 flex items-center gap-3 rounded-[12px] bg-white/92 p-3.5 shadow-xl ring-1 ring-ink/5 backdrop-blur">
        <MapPin className="size-5 shrink-0 text-brand" />
        <div className="min-w-0 text-xs">
          <div className="font-semibold">{t.steps.find((s) => s.current)?.place || "—"}</div>
          <div className="text-ink/50">Last update just now</div>
        </div>
      </div>
    </div>
  )
}

function MyBookings({ list, active, onCancel }) {
  return (
    <div className="mt-16">
      <Eyebrow>Your bookings</Eyebrow>
      <h2 className="mt-4 text-2xl font-semibold tracking-tight md:text-3xl">Saved on this device</h2>
      {list.length === 0 ? (
        <div className="mt-6 flex flex-col items-center rounded-[12px] border border-dashed border-ink/15 bg-white/60 p-10 text-center">
          <Inbox className="size-7 text-ink/30" />
          <p className="mt-3 text-sm text-ink/55">Bookings you make will appear here for quick tracking.</p>
          <button onClick={() => navigate("/book")} className="group mt-5 flex items-center gap-3 rounded-full bg-brand py-1.5 pr-1.5 pl-5 text-sm font-semibold text-white hover:bg-brand-2">
            Book a delivery
            <span className="grid size-8 place-items-center rounded-full bg-lime text-ink transition-transform group-hover:rotate-45"><ArrowUpRight className="size-4" /></span>
          </button>
        </div>
      ) : (
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {list.map((b) => {
            const t = getTracking(b.id)
            return (
              <div key={b.id} className={cn("flex items-center gap-4 rounded-[12px] bg-white p-4 ring-1 transition", active === b.id ? "ring-brand" : "ring-ink/[.06] hover:ring-ink/15")}>
                <span className="grid size-11 shrink-0 place-items-center rounded-[12px] bg-brand/10 text-brand"><Truck className="size-5" /></span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-sm font-semibold">
                    {b.id}
                    <span className={cn("rounded-full px-2 py-0.5 text-[10px]", t.cancelled ? "bg-red-50 text-red-600" : "bg-lime/25 text-[#2f7a1d]")}>{t.status}</span>
                  </div>
                  <div className="truncate text-xs text-ink/50">{cityOf(b.from.zip)} → {cityOf(b.to.zip)} · {t.appointment}</div>
                </div>
                <button onClick={() => navigate(`/track?id=${b.id}`)} className="rounded-full bg-cream px-4 py-2 text-xs font-semibold ring-1 ring-ink/10 hover:bg-sand">Track</button>
                {!t.cancelled && t.stage < 3 && (
                  <button onClick={() => onCancel(b.id)} className="hidden rounded-full px-3 py-2 text-xs font-semibold text-ink/50 hover:text-red-600 sm:block">Cancel</button>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
