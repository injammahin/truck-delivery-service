import { useEffect, useMemo, useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { toast } from "sonner"
import {
  ArrowLeft, ArrowRight, Check, ChevronLeft, ChevronRight, MapPin, Navigation, Package, Sofa, Snowflake, Zap,
  CalendarCheck, Download, ShieldCheck, Clock, Lock, Truck, User, Mail, Phone, Building2, Sparkles, Radar,
} from "lucide-react"
import { saveBooking } from "@/lib/bookings"
import { navigate } from "@/lib/router"
import { bookingServices, fleet, timeSlots, cargoTypes } from "@/data"
import { Eyebrow, SplitHeading, AnimatedNumber, ease } from "./ui"
import { cn } from "@/lib/utils"

const STEPS = ["Service", "Route", "Schedule", "Cargo", "Contact", "Review"]
const serviceIcons = { standard: Package, expedited: Zap, white: Sofa, reefer: Snowflake }
const perMile = { van: 1.35, box16: 1.85, box26: 2.35, semi: 2.85 }
const zipGeo = { 0: [-71.5, 42.3], 1: [-76, 41], 2: [-78.6, 36.8], 3: [-84, 32.5], 4: [-86, 40], 5: [-93, 44], 6: [-95, 39], 7: [-97, 31], 8: [-108, 40], 9: [-120, 37] }

function estimateMiles(a, b) {
  if (a.length !== 5 || b.length !== 5) return 0
  if (a === b) return 8
  if (a.slice(0, 3) === b.slice(0, 3)) return 12 + (Math.abs(+a - +b) % 35)
  const [lo1, la1] = zipGeo[a[0]]
  const [lo2, la2] = zipGeo[b[0]]
  const jitter = ((+a.slice(1, 3) - +b.slice(1, 3)) * 1.7) % 90
  const r = Math.PI / 180
  const d = 3959 * Math.acos(Math.min(1, Math.sin(la1 * r) * Math.sin(la2 * r) + Math.cos(la1 * r) * Math.cos(la2 * r) * Math.cos((lo2 - lo1) * r)))
  return Math.max(40, Math.round(d * 1.18 + Math.abs(jitter) + 30))
}

const initial = {
  service: "standard",
  vehicle: "box16",
  from: { address: "", zip: "" },
  to: { address: "", zip: "" },
  date: "",
  slot: "",
  cargo: { type: "Boxes & parcels", weight: 800, pallets: 2, liftgate: false, inside: false, insurance: true, fragile: false },
  contact: { name: "", email: "", phone: "", company: "", notes: "" },
  agree: false,
}

const fmtDate = (iso) => (iso ? new Date(iso + "T12:00:00").toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }) : "—")

export default function Booking({ prefill, page = false }) {
  const [step, setStep] = useState(0)
  const [dir, setDir] = useState(1)
  const [data, setData] = useState(initial)
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(null)

  useEffect(() => {
    if (!prefill) return
    setDone(null)
    setData((d) => ({
      ...d,
      service: prefill.service ?? d.service,
      vehicle: prefill.vehicle ?? d.vehicle,
      from: { ...d.from, zip: prefill.from ?? d.from.zip },
      to: { ...d.to, zip: prefill.to ?? d.to.zip },
      date: prefill.date ?? d.date,
    }))
    setStep(prefill.from || prefill.to ? 1 : 0)
  }, [prefill])

  const patch = (path, value) =>
    setData((d) => {
      const [a, b] = path.split(".")
      return b ? { ...d, [a]: { ...d[a], [b]: value } } : { ...d, [a]: value }
    })

  const miles = estimateMiles(data.from.zip, data.to.zip)
  const quote = useMemo(() => {
    const v = fleet.find((f) => f.id === data.vehicle)
    const s = bookingServices.find((x) => x.id === data.service)
    const lines = [[`${v.name} base`, v.rate]]
    if (miles) lines.push([`Linehaul · ${miles.toLocaleString()} mi`, miles * perMile[data.vehicle]])
    if (s.mult !== 1) lines.push([`${s.title} service`, (lines.reduce((a, l) => a + l[1], 0)) * (s.mult - 1)])
    if (data.cargo.liftgate) lines.push(["Liftgate", 65])
    if (data.cargo.inside) lines.push(["Inside delivery", 85])
    if (data.cargo.fragile) lines.push(["Fragile handling", 29])
    if (data.cargo.insurance) lines.push(["Declared-value cover", 39])
    const day = data.date ? new Date(data.date + "T12:00:00").getDay() : 1
    if (day === 0 || day === 6) lines.push(["Weekend appointment", 45])
    if (data.slot === timeSlots[0] || data.slot === timeSlots[5]) lines.push(["Off-peak window", 25])
    return { lines, total: lines.reduce((a, l) => a + l[1], 0), eta: s.eta }
  }, [data, miles])

  const validate = (i) => {
    const e = {}
    const zip = /^\d{5}$/
    if (i === 1) {
      if (!data.from.address.trim()) e["from.address"] = "Enter a pickup address"
      if (!zip.test(data.from.zip)) e["from.zip"] = "5-digit ZIP"
      if (!data.to.address.trim()) e["to.address"] = "Enter a drop-off address"
      if (!zip.test(data.to.zip)) e["to.zip"] = "5-digit ZIP"
    }
    if (i === 2) {
      if (!data.date) e.date = "Pick a delivery date"
      if (!data.slot) e.slot = "Pick an appointment window"
    }
    if (i === 4) {
      if (data.contact.name.trim().length < 2) e["contact.name"] = "Your full name"
      if (!/^\S+@\S+\.\S+$/.test(data.contact.email)) e["contact.email"] = "A valid email"
      if (data.contact.phone.replace(/\D/g, "").length < 10) e["contact.phone"] = "A 10-digit phone"
    }
    if (i === 5 && !data.agree) e.agree = "Please accept the terms"
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const next = () => {
    if (!validate(step)) {
      toast.error("A few details need your attention")
      return
    }
    if (step === STEPS.length - 1) return confirm()
    setDir(1)
    setStep((s) => s + 1)
  }
  const back = () => {
    setErrors({})
    setDir(-1)
    setStep((s) => Math.max(0, s - 1))
  }
  const jump = (i) => {
    if (i < step) {
      setErrors({})
      setDir(-1)
      setStep(i)
    }
  }

  const confirm = () => {
    const id = "BB-" + Math.floor(10000 + Math.random() * 89999)
    const { service, vehicle, from, to, date, slot, cargo, contact } = data
    saveBooking({ id, createdAt: Date.now(), total: quote.total, service, vehicle, from, to, date, slot, cargo, contact })
    setDone({ id, total: quote.total })
    toast.success(`Booking ${id} confirmed`, { description: `${fmtDate(data.date)} · ${data.slot}` })
  }

  const reset = () => {
    setData(initial)
    setStep(0)
    setDone(null)
  }

  return (
    <section id="book" className={page ? "relative pb-16" : "relative bg-white py-28 md:py-36"}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {!page && (
        <div className="grid items-end gap-8 md:grid-cols-2">
          <div>
            <Eyebrow>Book a delivery</Eyebrow>
            <h2 className="mt-5 text-3xl leading-[0.95] font-semibold tracking-[-0.04em] md:text-[2.75rem]">
              <SplitHeading text="Your appointment, locked in." italic={[2, 3]} />
            </h2>
          </div>
          <p className="max-w-md text-lg text-ink/60 md:justify-self-end">
            Six quick steps. Live all-in pricing as you go. Free rescheduling up to 12 hours before your window.
          </p>
        </div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 60, rotateX: 8 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.1, ease }}
          style={{ transformPerspective: 1400 }}
          className={(page ? "" : "mt-14 ") + "overflow-hidden rounded-[12px] bg-cream ring-1 ring-ink/5 shadow-[0_60px_120px_-40px_rgba(11,11,12,.35)]"}
        >
          <AnimatePresence mode="wait">
            {done ? (
              <Success key="done" data={data} done={done} onReset={reset} />
            ) : (
              <motion.div key="wizard" exit={{ opacity: 0, scale: 0.98 }} className="grid lg:grid-cols-[1fr_380px]">
                {/* Main */}
                <div className="flex min-h-[640px] flex-col p-6 md:p-10">
                  <Stepper step={step} onJump={jump} />

                  <div className="relative mt-10 flex-1">
                    <AnimatePresence mode="wait" custom={dir}>
                      <motion.div
                        key={step}
                        custom={dir}
                        initial={{ opacity: 0, x: dir * 40, filter: "blur(6px)" }}
                        animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                        exit={{ opacity: 0, x: dir * -40, filter: "blur(6px)" }}
                        transition={{ duration: 0.45, ease }}
                      >
                        {step === 0 && <StepService data={data} patch={patch} />}
                        {step === 1 && <StepRoute data={data} patch={patch} errors={errors} miles={miles} />}
                        {step === 2 && <StepSchedule data={data} patch={patch} errors={errors} />}
                        {step === 3 && <StepCargo data={data} patch={patch} />}
                        {step === 4 && <StepContact data={data} patch={patch} errors={errors} />}
                        {step === 5 && <StepReview data={data} patch={patch} errors={errors} miles={miles} onEdit={jump} />}
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <div className="mt-10 flex items-center justify-between gap-4 border-t border-ink/10 pt-6">
                    <button onClick={back} disabled={step === 0} className="flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition hover:bg-ink/5 disabled:opacity-0">
                      <ArrowLeft className="size-4" /> Back
                    </button>
                    <span className="hidden text-xs text-ink/40 sm:block">Step {step + 1} of {STEPS.length}</span>
                    <button
                      onClick={next}
                      className={cn(
                        "group flex items-center gap-2 rounded-full px-7 py-4 text-sm font-semibold transition",
                        step === STEPS.length - 1 ? "bg-brand text-white hover:shadow-[0_12px_40px_-8px_rgba(0,75,173,.8)]" : "bg-ink text-white hover:bg-ink/85"
                      )}
                    >
                      {step === STEPS.length - 1 ? (
                        <>
                          <Lock className="size-4" /> Confirm booking · ${Math.round(quote.total).toLocaleString()}
                        </>
                      ) : (
                        <>
                          Continue <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Summary */}
                <Summary data={data} quote={quote} miles={miles} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-ink/50">
          <span className="flex items-center gap-2"><ShieldCheck className="size-4 text-brand" /> $100k cargo coverage included</span>
          <span className="flex items-center gap-2"><Clock className="size-4 text-brand" /> Free reschedule up to 12h before</span>
          <span className="flex items-center gap-2"><Lock className="size-4 text-brand" /> No payment until pickup</span>
        </div>
      </div>
    </section>
  )
}

/* ───────── Pieces ───────── */
function Stepper({ step, onJump }) {
  return (
    <div>
      <div className="flex gap-1.5">
        {STEPS.map((s, i) => (
          <button key={s} onClick={() => onJump(i)} disabled={i >= step} className="group flex-1 text-left disabled:cursor-default">
            <div className="h-1 overflow-hidden rounded-full bg-ink/10">
              <motion.div className="h-full bg-brand" initial={false} animate={{ width: i < step ? "100%" : i === step ? "50%" : "0%" }} transition={{ duration: 0.6, ease }} />
            </div>
            <div className={cn("mt-2.5 hidden items-center gap-1.5 text-xs font-medium sm:flex", i === step ? "text-ink" : i < step ? "text-ink/60 group-hover:text-ink" : "text-ink/30")}>
              {i < step ? <Check className="size-3 text-brand" /> : <span className="tabular-nums">0{i + 1}</span>}
              {s}
            </div>
          </button>
        ))}
      </div>
      <div className="mt-3 text-xs font-medium text-ink/60 sm:hidden">0{step + 1} · {STEPS[step]}</div>
    </div>
  )
}

function Title({ children, sub }) {
  return (
    <div className="mb-8">
      <h3 className="text-2xl font-semibold tracking-tight md:text-[1.75rem]">{children}</h3>
      {sub && <p className="mt-2 text-ink/50">{sub}</p>}
    </div>
  )
}

function Field({ label, icon: Icon, error, className, ...props }) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-2 block text-xs font-semibold tracking-wider text-ink/50 uppercase">{label}</span>
      <span className={cn("flex items-center gap-3 rounded-[12px] bg-white px-4 ring-1 transition focus-within:ring-2", error ? "ring-red-400 focus-within:ring-red-400" : "ring-ink/10 focus-within:ring-brand")}>
        {Icon && <Icon className="size-4 shrink-0 text-ink/40" />}
        <input {...props} className="w-full bg-transparent py-4 text-[15px] outline-none placeholder:text-ink/30" />
      </span>
      <AnimatePresence>
        {error && (
          <motion.span initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-1.5 block text-xs text-red-500">
            {error}
          </motion.span>
        )}
      </AnimatePresence>
    </label>
  )
}

function OptionCard({ active, onClick, children, className }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "relative rounded-[12px] p-5 text-left ring-1 transition-colors",
        active ? "bg-brand/10 ring-2 ring-brand" : "bg-white ring-ink/10 hover:ring-ink/30",
        className
      )}
    >
      {active && (
        <motion.span layoutId={undefined} initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute top-4 right-4 grid size-6 place-items-center rounded-full bg-brand text-white">
          <Check className="size-3.5" strokeWidth={3} />
        </motion.span>
      )}
      {children}
    </motion.button>
  )
}

function StepService({ data, patch }) {
  return (
    <>
      <Title sub="Every option includes live tracking and photo proof of delivery.">What are we delivering?</Title>
      <div className="grid gap-3 sm:grid-cols-2">
        {bookingServices.map((s) => {
          const Icon = serviceIcons[s.id]
          const active = data.service === s.id
          return (
            <OptionCard key={s.id} active={active} onClick={() => patch("service", s.id)}>
              <Icon className={cn("size-6", active ? "text-brand" : "text-ink")} />
              <div className="mt-6 text-lg font-semibold">{s.title}</div>
              <div className={cn("text-sm", active ? "text-ink/60" : "text-ink/50")}>{s.desc} · {s.eta}</div>
            </OptionCard>
          )
        })}
      </div>

      <div className="mt-10 mb-4 text-xs font-semibold tracking-wider text-ink/50 uppercase">Vehicle</div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {fleet.map((f) => {
          const active = data.vehicle === f.id
          return (
            <OptionCard key={f.id} active={active} onClick={() => patch("vehicle", f.id)} className="p-4">
              <Truck className={cn("size-5", active ? "text-brand" : "text-ink/60")} />
              <div className="mt-4 text-sm font-semibold">{f.name}</div>
              <div className={cn("text-xs", active ? "text-ink/50" : "text-ink/40")}>up to {f.payload}</div>
            </OptionCard>
          )
        })}
      </div>
    </>
  )
}

function StepRoute({ data, patch, errors, miles }) {
  const zip = (k) => (e) => patch(k, e.target.value.replace(/\D/g, "").slice(0, 5))
  return (
    <>
      <Title sub="We serve every address in the lower 48 states.">Where from, where to?</Title>
      <div className="relative grid gap-6">
        <div className="grid gap-3 sm:grid-cols-[1fr_140px]">
          <Field label="Pickup address" icon={MapPin} placeholder="1200 S Alameda St, Los Angeles, CA" value={data.from.address} onChange={(e) => patch("from.address", e.target.value)} error={errors["from.address"]} />
          <Field label="ZIP" inputMode="numeric" placeholder="90021" value={data.from.zip} onChange={zip("from.zip")} error={errors["from.zip"]} />
        </div>
        <div className="grid gap-3 sm:grid-cols-[1fr_140px]">
          <Field label="Drop-off address" icon={Navigation} placeholder="2100 Ross Ave, Dallas, TX" value={data.to.address} onChange={(e) => patch("to.address", e.target.value)} error={errors["to.address"]} />
          <Field label="ZIP" inputMode="numeric" placeholder="75201" value={data.to.zip} onChange={zip("to.zip")} error={errors["to.zip"]} />
        </div>
      </div>

      <AnimatePresence>
        {miles > 0 && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
            <div className="mt-8 flex items-center gap-4 rounded-[12px] bg-white p-5 ring-1 ring-ink/10">
              <div className="text-center">
                <div className="text-xs text-ink/40">From</div>
                <div className="font-semibold">{data.from.zip}</div>
              </div>
              <div className="relative h-8 flex-1">
                <svg viewBox="0 0 300 32" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
                  <path d="M4 28 Q150 -12 296 28" fill="none" stroke="#004BAD" strokeWidth="2" strokeDasharray="5 6" vectorEffect="non-scaling-stroke" />
                </svg>
                <motion.div
                  animate={{ left: ["0%", "100%"] }}
                  transition={{ repeat: Infinity, duration: 3, ease: "easeInOut", repeatType: "reverse" }}
                  className="absolute top-0 -translate-x-1/2"
                >
                  <Truck className="size-5 text-brand" />
                </motion.div>
              </div>
              <div className="text-center">
                <div className="text-xs text-ink/40">To</div>
                <div className="font-semibold">{data.to.zip}</div>
              </div>
              <div className="ml-2 border-l border-ink/10 pl-5">
                <div className="text-2xl font-semibold">{miles.toLocaleString()}</div>
                <div className="text-xs text-ink/40">est. miles</div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function StepSchedule({ data, patch, errors }) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const [view, setView] = useState(() => {
    const d = data.date ? new Date(data.date + "T12:00:00") : today
    return new Date(d.getFullYear(), d.getMonth(), 1)
  })
  const max = new Date(today)
  max.setDate(max.getDate() + 90)

  const first = view.getDay()
  const daysIn = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate()
  const cells = [...Array(first).fill(null), ...Array.from({ length: daysIn }, (_, i) => new Date(view.getFullYear(), view.getMonth(), i + 1))]
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`
  const canPrev = view > new Date(today.getFullYear(), today.getMonth(), 1)

  const seed = data.date ? +data.date.slice(-2) : 0
  const slotState = (i) => (!data.date ? "open" : (seed + i * 3) % 7 === 0 ? "full" : (seed + i) % 5 === 0 ? "few" : "open")

  return (
    <>
      <Title sub="Appointments are 2-hour windows. We text 30 minutes before arrival.">Pick your appointment</Title>
      <div className="grid gap-8 md:grid-cols-[1.1fr_.9fr]">
        <div className={cn("rounded-[12px] bg-white p-5 ring-1", errors.date ? "ring-red-400" : "ring-ink/10")}>
          <div className="mb-4 flex items-center justify-between">
            <div className="font-semibold">{view.toLocaleDateString("en-US", { month: "long", year: "numeric" })}</div>
            <div className="flex gap-1">
              <button disabled={!canPrev} onClick={() => setView(new Date(view.getFullYear(), view.getMonth() - 1, 1))} className="grid size-9 place-items-center rounded-full hover:bg-ink/5 disabled:opacity-20" aria-label="Previous month">
                <ChevronLeft className="size-4" />
              </button>
              <button disabled={new Date(view.getFullYear(), view.getMonth() + 1, 1) > max} onClick={() => setView(new Date(view.getFullYear(), view.getMonth() + 1, 1))} className="grid size-9 place-items-center rounded-full hover:bg-ink/5 disabled:opacity-20" aria-label="Next month">
                <ChevronRight className="size-4" />
              </button>
            </div>
          </div>
          <div className="grid grid-cols-7 text-center text-[11px] font-semibold text-ink/40">
            {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => <div key={i} className="py-2">{d}</div>)}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {cells.map((d, i) => {
              if (!d) return <div key={i} />
              const disabled = d < today || d > max
              const sel = data.date === iso(d)
              const isToday = d.getTime() === today.getTime()
              return (
                <button
                  key={i}
                  disabled={disabled}
                  onClick={() => {
                    patch("date", iso(d))
                    patch("slot", "")
                  }}
                  className={cn(
                    "relative aspect-square rounded-[12px] text-sm font-medium transition",
                    sel ? "font-semibold text-white" : "hover:bg-brand/10",
                    disabled && "pointer-events-none text-ink/20"
                  )}
                >
                  {sel && <motion.span layoutId="cal-sel" className="absolute inset-0 rounded-[12px] bg-brand" transition={{ duration: 0.35, ease }} />}
                  <span className="relative">{d.getDate()}</span>
                  {isToday && <span className={cn("absolute bottom-1.5 left-1/2 size-1 -translate-x-1/2 rounded-full", sel ? "bg-white" : "bg-brand")} />}
                </button>
              )
            })}
          </div>
        </div>

        <div>
          <div className="mb-3 flex items-baseline justify-between">
            <span className="text-xs font-semibold tracking-wider text-ink/50 uppercase">Window · {fmtDate(data.date)}</span>
            {errors.slot && <span className="text-xs text-red-500">{errors.slot}</span>}
          </div>
          <div className="grid gap-2">
            {timeSlots.map((t, i) => {
              const st = slotState(i)
              const sel = data.slot === t
              return (
                <button
                  key={t}
                  disabled={!data.date || st === "full"}
                  onClick={() => patch("slot", t)}
                  className={cn(
                    "flex items-center justify-between rounded-[12px] px-5 py-3.5 text-sm font-medium ring-1 transition",
                    sel ? "bg-brand text-white ring-brand" : "bg-white ring-ink/10 hover:ring-ink/30",
                    (!data.date || st === "full") && "cursor-not-allowed opacity-40"
                  )}
                >
                  <span className="flex items-center gap-3">
                    <Clock className={cn("size-4", sel ? "text-white" : "text-ink/40")} /> {t}
                  </span>
                  <span className={cn("text-xs", sel ? "text-white font-semibold" : st === "few" ? "text-orange-500" : "text-ink/40")}>
                    {st === "full" ? "Full" : st === "few" ? "2 left" : i === 0 || i === 5 ? "+$25" : "Available"}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </>
  )
}

function Toggle({ label, desc, price, checked, onChange }) {
  return (
    <button type="button" onClick={() => onChange(!checked)} className={cn("flex items-center justify-between gap-4 rounded-[12px] bg-white p-4 text-left ring-1 transition", checked ? "ring-brand" : "ring-ink/10 hover:ring-ink/30")}>
      <span>
        <span className="block text-sm font-semibold">{label} <span className="font-normal text-ink/40">· {price}</span></span>
        <span className="text-xs text-ink/50">{desc}</span>
      </span>
      <span className={cn("relative h-6 w-11 shrink-0 rounded-full transition-colors", checked ? "bg-brand" : "bg-ink/15")}>
        <motion.span animate={{ x: checked ? 22 : 2 }} transition={{ type: "spring", stiffness: 500, damping: 30 }} className="absolute top-1 size-4 rounded-full bg-white shadow" />
      </span>
    </button>
  )
}

function StepCargo({ data, patch }) {
  const c = data.cargo
  return (
    <>
      <Title sub="Rough numbers are fine — your driver confirms on pickup.">Tell us about the cargo</Title>
      <div className="flex flex-wrap gap-2">
        {cargoTypes.map((t) => (
          <button key={t} onClick={() => patch("cargo.type", t)} className={cn("rounded-full px-4 py-2.5 text-sm font-medium ring-1 transition", c.type === t ? "bg-brand text-white ring-brand" : "bg-white ring-ink/10 hover:ring-ink/30")}>
            {t}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="rounded-[12px] bg-white p-5 ring-1 ring-ink/10">
          <div className="flex items-baseline justify-between">
            <span className="text-xs font-semibold tracking-wider text-ink/50 uppercase">Total weight</span>
            <span className="text-2xl font-semibold tabular-nums">{Number(c.weight).toLocaleString()} <span className="text-sm text-ink/40">lb</span></span>
          </div>
          <input type="range" min={50} max={45000} step={50} value={c.weight} onChange={(e) => patch("cargo.weight", +e.target.value)} className="mt-5 w-full" />
        </div>
        <div className="flex items-center justify-between rounded-[12px] bg-white p-5 ring-1 ring-ink/10">
          <span className="text-xs font-semibold tracking-wider text-ink/50 uppercase">Pallets / large items</span>
          <div className="flex items-center gap-3">
            <button onClick={() => patch("cargo.pallets", Math.max(0, c.pallets - 1))} className="grid size-10 place-items-center rounded-full bg-cream text-lg hover:bg-sand">−</button>
            <span className="w-8 text-center text-2xl font-semibold tabular-nums">{c.pallets}</span>
            <button onClick={() => patch("cargo.pallets", Math.min(26, c.pallets + 1))} className="grid size-10 place-items-center rounded-full bg-cream text-lg hover:bg-sand">+</button>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-3 md:grid-cols-2">
        <Toggle label="Liftgate" price="$65" desc="No dock at pickup or drop-off" checked={c.liftgate} onChange={(v) => patch("cargo.liftgate", v)} />
        <Toggle label="Inside delivery" price="$85" desc="Carried to the room of choice" checked={c.inside} onChange={(v) => patch("cargo.inside", v)} />
        <Toggle label="Fragile handling" price="$29" desc="Blanket wrap and strapping" checked={c.fragile} onChange={(v) => patch("cargo.fragile", v)} />
        <Toggle label="Declared-value cover" price="$39" desc="Full replacement up to $250k" checked={c.insurance} onChange={(v) => patch("cargo.insurance", v)} />
      </div>
    </>
  )
}

function StepContact({ data, patch, errors }) {
  const c = data.contact
  return (
    <>
      <Title sub="We’ll send confirmation, live tracking and driver details here.">Who should we keep posted?</Title>
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Full name" icon={User} placeholder="Alex Morgan" value={c.name} onChange={(e) => patch("contact.name", e.target.value)} error={errors["contact.name"]} />
        <Field label="Company (optional)" icon={Building2} placeholder="Morgan Supply Co." value={c.company} onChange={(e) => patch("contact.company", e.target.value)} />
        <Field label="Email" type="email" icon={Mail} placeholder="alex@company.com" value={c.email} onChange={(e) => patch("contact.email", e.target.value)} error={errors["contact.email"]} />
        <Field label="Mobile" type="tel" icon={Phone} placeholder="(555) 014-8800" value={c.phone} onChange={(e) => patch("contact.phone", e.target.value)} error={errors["contact.phone"]} />
      </div>
      <label className="mt-4 block">
        <span className="mb-2 block text-xs font-semibold tracking-wider text-ink/50 uppercase">Notes for the driver</span>
        <textarea rows={3} value={c.notes} onChange={(e) => patch("contact.notes", e.target.value)} placeholder="Gate code, loading dock hours, stairs…" className="w-full resize-none rounded-[12px] bg-white p-4 text-[15px] ring-1 ring-ink/10 outline-none focus:ring-2 focus:ring-brand" />
      </label>
    </>
  )
}

function StepReview({ data, patch, errors, miles, onEdit }) {
  const s = bookingServices.find((x) => x.id === data.service)
  const v = fleet.find((f) => f.id === data.vehicle)
  const rows = [
    ["Service", `${s.title} · ${v.name}`, 0],
    ["Route", `${data.from.address} (${data.from.zip}) → ${data.to.address} (${data.to.zip}) · ${miles.toLocaleString()} mi`, 1],
    ["Appointment", `${fmtDate(data.date)} · ${data.slot}`, 2],
    ["Cargo", `${data.cargo.type} · ${Number(data.cargo.weight).toLocaleString()} lb · ${data.cargo.pallets} pallets`, 3],
    ["Contact", `${data.contact.name} · ${data.contact.email} · ${data.contact.phone}`, 4],
  ]
  return (
    <>
      <Title sub="Double-check the details, then lock in your window.">Review & confirm</Title>
      <div className="divide-y divide-ink/10 rounded-[12px] bg-white ring-1 ring-ink/10">
        {rows.map(([k, val, i]) => (
          <div key={k} className="flex items-start justify-between gap-4 p-5">
            <div>
              <div className="text-xs font-semibold tracking-wider text-ink/40 uppercase">{k}</div>
              <div className="mt-1 text-[15px] font-medium">{val}</div>
            </div>
            <button onClick={() => onEdit(i)} className="shrink-0 text-sm font-semibold text-ink/50 underline-offset-4 hover:text-ink hover:underline">Edit</button>
          </div>
        ))}
      </div>
      <label className="mt-6 flex cursor-pointer items-start gap-3">
        <button type="button" onClick={() => patch("agree", !data.agree)} className={cn("mt-0.5 grid size-5 shrink-0 place-items-center rounded-md ring-1 transition", data.agree ? "bg-brand ring-brand" : errors.agree ? "bg-white ring-red-400" : "bg-white ring-ink/20")}>
          {data.agree && <Check className="size-3.5" strokeWidth={3} />}
        </button>
        <span className="text-sm text-ink/60" onClick={() => patch("agree", !data.agree)}>
          I agree to the Beyond Borders <a className="font-medium text-ink underline">Terms of Carriage</a> and understand payment is collected at pickup.
        </span>
      </label>
    </>
  )
}

function Summary({ data, quote, miles }) {
  const s = bookingServices.find((x) => x.id === data.service)
  const v = fleet.find((f) => f.id === data.vehicle)
  return (
    <aside className="relative overflow-hidden border-t border-ink/5 bg-white p-6 text-ink md:p-8 lg:border-t-0 lg:border-l">
      <div className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-brand/25 blur-[100px]" />
      <div className="relative flex h-full flex-col">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold tracking-widest text-ink/40 uppercase">Live quote</span>
          <span className="flex items-center gap-1.5 rounded-full bg-cream px-3 py-1 text-[11px] text-ink/60">
            <Sparkles className="size-3 text-brand" /> All-in pricing
          </span>
        </div>
        <div className="mt-5 text-[2.5rem] font-semibold tracking-[-0.03em] tabular-nums">
          <AnimatedNumber value={quote.total} />
        </div>
        <div className="mt-1 text-sm text-ink/40">Fuel, tolls & handling included</div>

        <div className="mt-8 space-y-4 text-sm">
          <Row k="Service" v={s.title} />
          <Row k="Vehicle" v={v.name} />
          <Row k="Route" v={miles ? `${data.from.zip} → ${data.to.zip}` : "—"} />
          <Row k="Date" v={fmtDate(data.date)} />
          <Row k="Window" v={data.slot || "—"} />
          <Row k="Est. transit" v={quote.eta} />
        </div>

        <div className="mt-8 space-y-2.5 border-t border-ink/10 pt-6 text-sm">
          <AnimatePresence initial={false}>
            {quote.lines.map(([k, val]) => (
              <motion.div key={k.split(" ·")[0]} layout initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="flex justify-between text-ink/60">
                <span>{k}</span>
                <span className="tabular-nums text-ink">${Math.round(val).toLocaleString()}</span>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="mt-auto pt-8">
          <div className="flex items-center gap-3 rounded-[12px] bg-cream p-4 text-xs text-ink/60">
            <ShieldCheck className="size-8 shrink-0 text-brand" />
            Price lock for 24 hours. Pay nothing until the truck arrives.
          </div>
        </div>
      </div>
    </aside>
  )
}

function Row({ k, v }) {
  return (
    <div className="flex justify-between gap-4">
      <span className="text-ink/40">{k}</span>
      <span className="truncate text-right font-medium">{v}</span>
    </div>
  )
}

function Success({ data, done, onReset }) {
  const downloadIcs = () => {
    const [startH] = data.slot.match(/\d+/) || ["9"]
    const pm = /PM/.test(data.slot.split("–")[0]) || (+startH < 7 && +startH !== 12) ? 12 : 0
    const h = (+startH % 12) + pm
    const d = data.date.replace(/-/g, "")
    const pad = (n) => String(n).padStart(2, "0")
    const ics = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//BeyondBorders//Booking//EN", "BEGIN:VEVENT",
      `UID:${done.id}@beyondborderscargo.com`, `DTSTART:${d}T${pad(h)}0000`, `DTEND:${d}T${pad(h + 2)}0000`,
      `SUMMARY:Beyond Borders delivery ${done.id}`, `LOCATION:${data.to.address} ${data.to.zip}`,
      `DESCRIPTION:Pickup ${data.from.address} ${data.from.zip}`, "END:VEVENT", "END:VCALENDAR",
    ].join("\r\n")
    const a = document.createElement("a")
    a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }))
    a.download = `bbc-${done.id}.ics`
    a.click()
  }

  return (
    <motion.div key="success" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, ease }} className="relative overflow-hidden bg-white px-6 py-20 text-center text-ink md:py-28">
      <div className="pointer-events-none absolute top-0 left-1/2 size-[500px] -translate-x-1/2 rounded-full bg-brand/20 blur-[120px]" />
      {Array.from({ length: 24 }).map((_, i) => (
        <motion.span
          key={i}
          className="absolute top-1/3 left-1/2 size-2 rounded-sm"
          style={{ background: i % 3 ? "#004BAD" : "#7ed956" }}
          initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
          animate={{ x: Math.cos(i * 0.9) * (180 + (i % 5) * 50), y: Math.sin(i * 0.9) * (140 + (i % 4) * 40) + 120, opacity: 0, rotate: 360 }}
          transition={{ duration: 1.6, ease: "easeOut", delay: 0.2 }}
        />
      ))}
      <motion.div initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 200, damping: 14, delay: 0.15 }} className="relative mx-auto grid size-24 place-items-center rounded-full bg-brand text-white">
        <Check className="size-12" strokeWidth={3} />
      </motion.div>
      <h3 className="relative mt-8 text-3xl font-semibold tracking-tight md:text-[2.75rem]">
        You’re booked<span className="font-serif font-normal italic text-brand">.</span>
      </h3>
      <p className="relative mx-auto mt-4 max-w-md text-ink/60">
        Confirmation sent to <b className="text-ink">{data.contact.email}</b>. We’ll text {data.contact.phone} 30 minutes before arrival.
      </p>
      <div className="relative mx-auto mt-10 grid max-w-2xl gap-3 text-left sm:grid-cols-3">
        {[
          ["Booking ID", done.id],
          ["Appointment", `${fmtDate(data.date)} · ${data.slot.split("–")[0].trim()}`],
          ["Total", `$${Math.round(done.total).toLocaleString()}`],
        ].map(([k, v]) => (
          <div key={k} className="rounded-[12px] bg-cream p-4">
            <div className="text-xs text-ink/40">{k}</div>
            <div className="mt-1 font-semibold">{v}</div>
          </div>
        ))}
      </div>
      <div className="relative mt-10 flex flex-wrap justify-center gap-3">
        <button onClick={() => navigate(`/track?id=${done.id}`)} className="flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-semibold text-white hover:bg-brand-2">
          <Radar className="size-4" /> Track this delivery
        </button>
        <button onClick={downloadIcs} className="flex items-center gap-2 rounded-full bg-cream px-6 py-3.5 text-sm font-semibold ring-1 ring-ink/10 hover:bg-sand">
          <Download className="size-4" /> Add to calendar
        </button>
        <button onClick={onReset} className="flex items-center gap-2 rounded-full bg-cream px-6 py-3.5 text-sm font-semibold ring-1 ring-ink/10 hover:bg-sand">
          <CalendarCheck className="size-4" /> Book another delivery
        </button>
      </div>
    </motion.div>
  )
}
