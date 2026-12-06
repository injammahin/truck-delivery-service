import { useEffect, useRef, useState } from "react"
import { motion, useScroll, useTransform } from "motion/react"
import { ArrowRight, ArrowUpRight, MapPin, Navigation, CalendarDays, Star, ShieldCheck, Lock, Radar } from "lucide-react"
import { media } from "@/data"
import { ease, scrollToId, Counter } from "./ui"

const today = () => new Date().toISOString().slice(0, 10)

const stats = [
  { value: 99.2, decimals: 1, suffix: "%", label: "On-time arrival" },
  { value: 48, suffix: "", label: "States covered" },
  { value: 3400, suffix: "+", label: "Vetted drivers" },
  { value: 24, suffix: "/7", label: "Live dispatch" },
]

export default function Hero({ onQuickBook }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.1])
  const videoY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"])
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 120])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])
  // scroll fade/drift only on desktop — on mobile the hero is taller than the screen
  const [desktop, setDesktop] = useState(() => typeof window !== "undefined" && window.matchMedia("(min-width: 1024px)").matches)
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)")
    const on = () => setDesktop(mq.matches)
    mq.addEventListener("change", on)
    return () => mq.removeEventListener("change", on)
  }, [])

  const [form, setForm] = useState({ from: "", to: "", date: "" })
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: k === "date" ? e.target.value : e.target.value.replace(/\D/g, "").slice(0, 5) }))

  const submit = (e) => {
    e.preventDefault()
    onQuickBook(form)
    scrollToId("book")
  }

  return (
    <section id="top" ref={ref} className="relative min-h-[100svh] overflow-hidden bg-ink lg:h-[100svh] lg:min-h-[780px]">
      {/* Background video */}
      <motion.div style={{ scale: videoScale, y: videoY }} className="absolute inset-0">
        <video className="h-full w-full object-cover" src={media.heroVideo} poster={media.heroPoster} autoPlay muted loop playsInline />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#06122a]/85 via-[#06122a]/45 to-[#06122a]/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#06122a]/80 via-transparent to-[#06122a]/30" />

      <motion.div style={desktop ? { y: contentY, opacity: fade } : undefined} className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col px-5 pt-[92px] sm:px-8 lg:h-full lg:min-h-0 lg:pt-[76px]">
        <div className="grid flex-1 items-center gap-10 py-8 lg:gap-16 lg:py-10 lg:grid-cols-[1.15fr_.85fr] lg:gap-16">
          {/* Copy */}
          <div className="max-w-xl">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8, ease }}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 py-1.5 pr-4 pl-1.5 text-xs font-medium text-white/90 backdrop-blur-md"
            >
              <span className="rounded-full bg-lime px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-ink uppercase">New</span>
              Same-day expedited, now in all 48 states
            </motion.div>

            <h1 className="mt-7 text-[2.2rem] leading-[1.02] font-semibold tracking-[-0.035em] text-white sm:text-5xl xl:text-[3.5rem]">
              {[
                [["Freight", false], ["across", false], ["America,", false]],
                [["delivered", false], ["beyond", true], ["borders.", true]],
              ].map((line, li) => (
                <span key={li} className="block overflow-hidden pb-[0.08em]">
                  <motion.span
                    initial={{ y: "105%" }}
                    animate={{ y: 0 }}
                    transition={{ delay: 0.2 + li * 0.12, duration: 1, ease }}
                    className="inline-block"
                  >
                    {line.map(([w, it], i) => (
                      <span key={i} className={it ? "text-gradient pr-[0.05em] font-serif font-normal italic" : ""}>
                        {w}
                        {i < line.length - 1 ? " " : ""}
                      </span>
                    ))}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8, ease }}
              className="mt-6 max-w-md text-[17px] leading-relaxed text-white/75"
            >
              Guaranteed delivery appointments anywhere in the continental US — vetted drivers, live tracking and all-in pricing.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75, duration: 0.8, ease }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <button onClick={() => scrollToId("book")} className="group flex items-center gap-3 rounded-full bg-white py-1.5 pr-1.5 pl-6 text-sm font-semibold text-ink transition hover:bg-lime">
                Book a delivery
                <span className="grid size-9 place-items-center rounded-full bg-brand text-white transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight className="size-4" />
                </span>
              </button>
              <button onClick={() => scrollToId("track")} className="flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/10">
                <Radar className="size-4 text-lime" /> Track a shipment
              </button>
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 0.8 }} className="mt-10 flex items-center gap-4">
              <div className="flex -space-x-2">
                {[
                  "photo-1500648767791-00dcc994a43e",
                  "photo-1494790108377-be9c29b29330",
                  "photo-1507003211169-0a1dd7228f2d",
                  "photo-1438761681033-6461ffad8d80",
                ].map((p) => (
                  <img
                    key={p}
                    src={`https://images.unsplash.com/${p}?w=96&h=96&fit=crop&crop=faces&q=80`}
                    alt="Customer"
                    className="size-9 rounded-full object-cover ring-2 ring-white/90"
                  />
                ))}
              </div>
              <div className="text-sm">
                <div className="flex items-center gap-1 font-semibold text-white">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-3.5 fill-lime text-lime" />
                  ))}
                  <span className="ml-1.5">4.9</span>
                </div>
                <div className="text-xs text-white/60">Trusted by 38,000+ shippers</div>
              </div>
            </motion.div>
          </div>

          {/* Focused quote card */}
          <motion.form
            onSubmit={submit}
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.6, duration: 1, ease }}
            className="relative w-full max-w-[420px] justify-self-start rounded-[12px] bg-white/95 p-2 shadow-[0_40px_100px_-30px_rgba(0,0,0,.6)] ring-1 ring-white/40 backdrop-blur-xl lg:justify-self-end"
          >
            <div className="rounded-[12px] bg-gradient-to-br from-brand to-[#0a3a85] px-6 py-5 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-lg font-semibold tracking-tight">Book a delivery</div>
                  <div className="text-xs text-white/70">Start here — finish in about 60 seconds</div>
                </div>
                <span className="flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-medium">
                  <span className="size-1.5 rounded-full bg-lime" /> Live rates
                </span>
              </div>
            </div>

            <div className="space-y-2.5 p-4">
              <div className="grid gap-2.5">
                <Field icon={MapPin} label="Pickup ZIP" value={form.from} onChange={set("from")} placeholder="90021" inputMode="numeric" />
                <Field icon={Navigation} label="Drop-off ZIP" value={form.to} onChange={set("to")} placeholder="75201" inputMode="numeric" />
              </div>
              <Field icon={CalendarDays} label="Delivery date" type="date" min={today()} value={form.date} onChange={set("date")} />

              <button className="group mt-2 flex w-full items-center justify-center gap-2 rounded-[12px] bg-brand px-6 py-4 text-sm font-semibold text-white shadow-[0_16px_40px_-14px_rgba(0,75,173,.8)] transition hover:bg-brand-2">
                Continue to booking
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </button>

              <div className="flex items-center justify-between px-1 pt-2 text-[11px] text-ink/55">
                <span className="flex items-center gap-1.5">
                  <Lock className="size-3.5 text-brand" /> No payment until pickup
                </span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="size-3.5 text-brand" /> $100k insured
                </span>
              </div>
            </div>
          </motion.form>
        </div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8, ease }}
          className="mb-8 grid grid-cols-2 gap-y-4 border-t border-white/15 pt-6 md:grid-cols-[repeat(4,1fr)_auto]"
        >
          {stats.map((st, i) => (
            <div key={st.label} className={`py-2 md:px-6 ${i ? "md:border-l md:border-white/15" : "md:pl-0"}`}>
              <div className="text-2xl font-semibold tracking-tight text-white tabular-nums">
                <Counter value={st.value} decimals={st.decimals} suffix={st.suffix} delay={1.2} />
              </div>
              <div className="text-xs text-white/55">{st.label}</div>
            </div>
          ))}
          <button onClick={() => scrollToId("services")} className="hidden items-center gap-3 pl-6 text-xs font-medium text-white/70 hover:text-white md:flex">
            Scroll
            <span className="relative h-9 w-5 rounded-full border border-white/40">
              <motion.span animate={{ y: [4, 16, 4] }} transition={{ repeat: Infinity, duration: 1.8 }} className="absolute top-0 left-1/2 h-2 w-1 -translate-x-1/2 rounded-full bg-lime" />
            </span>
          </button>
        </motion.div>
      </motion.div>
    </section>
  )
}

function Field({ icon: Icon, label, ...props }) {
  return (
    <label className="relative flex cursor-text items-center gap-3 rounded-[12px] bg-cream px-4 py-3 ring-1 ring-transparent transition hover:ring-ink/10 focus-within:bg-white focus-within:ring-brand">
      <span className="grid size-7 shrink-0 place-items-center rounded-full bg-white text-brand shadow-sm">
        <Icon className="size-3.5" />
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="text-[10px] font-semibold tracking-wider text-ink/45 uppercase">{label}</span>
        <input {...props} className="w-full bg-transparent text-[15px] font-medium text-ink outline-none placeholder:text-ink/30" />
      </span>
    </label>
  )
}
