import { useRef, useState } from "react"
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from "motion/react"
import { ArrowUpRight, Plus, Star, Search, PackageCheck, Truck, Warehouse, MapPinned, CheckCircle2, Quote, Mail, Phone } from "lucide-react"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faInstagram, faLinkedinIn, faXTwitter, faYoutube } from "@fortawesome/free-brands-svg-icons"
import { services, steps, stats, testimonials, faqs, media } from "@/data"
import { Reveal, SplitHeading, Eyebrow, Tilt, Counter, ease, scrollToId, PrimaryButton, Logo, Magnetic } from "./ui"
import { cn } from "@/lib/utils"
import TruckScene from "./TruckScene"

/* ───────── Marquee ───────── */
const brands = ["NORTHFIELD", "Pike & Oak", "COASTAL FRESH", "lumen labs", "APEX SUPPLY", "Meridian", "KESTREL", "Bluewater Co.", "TERRA HOME", "Vantage"]
export function Marquee() {
  return (
    <section className="border-y border-ink/5 bg-white py-10 text-ink/35">
      <div className="mask-fade-x flex overflow-hidden">
        <div className="animate-marquee flex shrink-0 items-center gap-16 pr-16">
          {[...brands, ...brands].map((b, i) => (
            <span key={i} className={cn("text-2xl whitespace-nowrap transition hover:text-ink", i % 3 === 1 ? "font-serif italic" : "font-bold tracking-tight")}>
              {b}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ───────── Services bento ───────── */
export function Services({ onPick }) {
  return (
    <section id="services" className="relative bg-cream py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-end gap-8 md:grid-cols-2">
          <div>
            <Eyebrow>What we move</Eyebrow>
            <h2 className="mt-5 text-5xl leading-[0.95] font-semibold tracking-[-0.04em] md:text-7xl">
              <SplitHeading text="One partner for every kind of load" italic={[4, 5, 6]} />
            </h2>
          </div>
          <Reveal className="max-w-md text-lg text-ink/60 md:justify-self-end">
            From a single sofa to a 53′ trailer of retail stock — every service ships with live tracking, photo proof of delivery and a guaranteed window.
          </Reveal>
        </div>

        <div className="mt-16 grid auto-rows-[280px] gap-4 md:grid-cols-4">
          {services.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.06} className={s.span}>
              <Tilt className="h-full" max={6}>
                <button
                  onClick={() => onPick({ service: s.id === "ftl" || s.id === "warehouse" ? "standard" : s.id })}
                  className="group relative h-full w-full overflow-hidden rounded-[12px] bg-sand text-left text-white"
                >
                  <img src={s.img} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-[1.2s] ease-out group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/5 to-transparent" />
                  <div className="relative flex h-full flex-col justify-between p-6" style={{ transform: "translateZ(30px)" }}>
                    <div className="flex items-start justify-between">
                      <span className="glass rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide">{s.tag}</span>
                      <span className="grid size-10 place-items-center rounded-full bg-white text-ink transition duration-500 group-hover:rotate-45 group-hover:bg-brand group-hover:text-white">
                        <ArrowUpRight className="size-4" />
                      </span>
                    </div>
                    <div>
                      <h3 className={cn("font-semibold tracking-tight", i === 0 ? "text-4xl md:text-5xl" : "text-2xl")}>{s.title}</h3>
                      <p className="mt-2 max-w-sm text-sm text-white/70">{s.text}</p>
                    </div>
                  </div>
                </button>
              </Tilt>
            </Reveal>
          ))}
          <Reveal delay={0.4} className="md:col-span-2">
            <Tilt className="h-full" max={6}>
              <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[12px] bg-brand p-7 text-white">
                <Truck className="absolute -right-6 -bottom-8 size-56 rotate-[-8deg] text-white/[.1]" strokeWidth={1.2} />
                <div className="relative flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-white/60 uppercase">
                  <span className="size-1.5 rounded-full bg-lime" /> Custom freight
                </div>
                <div className="relative">
                  <h3 className="max-w-md text-3xl font-semibold tracking-tight md:text-4xl">
                    Something bigger? <span className="font-serif font-normal italic">Let’s plan it.</span>
                  </h3>
                  <p className="mt-2 max-w-sm text-sm text-white/70">Recurring routes, oversized loads or multi-stop runs — our freight desk replies in under 2 minutes.</p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <button onClick={() => scrollToId("book")} className="group flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-brand">
                      Book now <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" />
                    </button>
                    <a href="tel:+18005550148" className="rounded-full bg-white/15 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/30 hover:bg-white/25">(800) 555-0148</a>
                  </div>
                </div>
              </div>
            </Tilt>
          </Reveal>
        </div>

        {/* Stats */}
        <div className="mt-24 grid grid-cols-2 gap-y-12 border-t border-ink/10 pt-12 md:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="md:border-l md:border-ink/10 md:pl-8 first:md:border-0 first:md:pl-0">
              <div className="text-5xl font-semibold tracking-[-0.04em] md:text-6xl">
                <Counter value={s.value} decimals={s.decimals} suffix={s.suffix} />
              </div>
              <div className="mt-2 text-sm text-ink/50">{s.label}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ───────── Process with scroll-driven truck ───────── */
export function Process() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] })
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 20 })
  const width = useTransform(p, [0, 1], ["0%", "100%"])

  return (
    <section id="process" ref={ref} className="relative overflow-hidden bg-white py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>How it works</Eyebrow>
          <h2 className="mt-5 text-5xl leading-[0.95] font-semibold tracking-[-0.04em] md:text-7xl">
            <SplitHeading text="Booked to delivered, in four quiet steps." italic={[5, 6]} />
          </h2>
        </div>

        <div className="relative mt-20">
          <div className="absolute top-7 right-0 left-0 hidden h-px bg-ink/10 md:block">
            <motion.div style={{ width }} className="relative h-full bg-brand">
              <span className="absolute top-1/2 right-0 grid size-14 translate-x-1/2 -translate-y-1/2 place-items-center rounded-[12px] bg-brand text-white shadow-xl">
                <Truck className="size-6" />
              </span>
            </motion.div>
          </div>

          <div className="grid gap-12 md:grid-cols-4 md:gap-8">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.1} className="relative md:pt-24">
                <div className="mb-4 text-xs font-bold tracking-widest text-brand">{s.n}</div>
                <h3 className="text-2xl font-semibold tracking-tight">{s.title}</h3>
                <p className="mt-3 text-ink/60">{s.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ───────── 3D parcel + tracking ───────── */
const trackEvents = [
  { t: "Today · 9:42 AM", title: "Out for delivery", place: "Denver, CO", icon: Truck, done: true, live: true },
  { t: "Today · 5:10 AM", title: "Departed hub", place: "Denver Hub 04", icon: Warehouse, done: true },
  { t: "Yesterday · 11:28 PM", title: "Arrived at hub", place: "Denver Hub 04", icon: MapPinned, done: true },
  { t: "Yesterday · 7:40 AM", title: "Picked up", place: "Dallas, TX", icon: PackageCheck, done: true },
]

export function Showcase() {
  const ref = useRef(null)
  const [id, setId] = useState("")
  const [result, setResult] = useState(null)

  const track = (e) => {
    e.preventDefault()
    setResult((id.trim() || "BB-48213").toUpperCase())
  }

  return (
    <section id="track" ref={ref} className="relative overflow-hidden bg-cream py-28 text-ink md:py-36">
      <div className="pointer-events-none absolute top-1/3 left-1/4 size-[520px] -translate-x-1/2 rounded-full bg-brand/25 blur-[140px]" />
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.2fr_.8fr]">
        {/* 3D truck on the way (WebGL canvas) */}
        <Reveal>
          <TruckScene />
        </Reveal>

        {/* Tracking */}
        <div>
          <Eyebrow>Real-time tracking</Eyebrow>
          <h2 className="mt-5 text-5xl leading-[0.95] font-semibold tracking-[-0.04em] md:text-6xl">
            <SplitHeading text="Know where it is. Every single mile." italic={[4, 5]} />
          </h2>
          <p className="mt-6 max-w-lg text-ink/60">GPS pings every 30 seconds, temperature and door sensors, and a direct line to your driver. Try it with any ID.</p>

          <form onSubmit={track} className="mt-8 flex max-w-lg items-center gap-2 rounded-full bg-white p-1.5 shadow-[0_20px_50px_-25px_rgba(11,11,12,.3)] ring-1 ring-ink/5 focus-within:ring-brand/60">
            <Search className="ml-4 size-4 text-ink/40" />
            <input value={id} onChange={(e) => setId(e.target.value)} placeholder="Tracking ID — try BB-48213" className="min-w-0 flex-1 bg-transparent px-2 py-3 text-sm outline-none placeholder:text-ink/30" />
            <PrimaryButton className="px-6 py-3">Track</PrimaryButton>
          </form>

          <AnimatePresence mode="wait">
            {result && (
              <motion.div
                key={result}
                initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease }}
                className="mt-6 max-w-lg rounded-[12px] bg-white p-6 shadow-[0_30px_70px_-30px_rgba(11,11,12,.3)] ring-1 ring-ink/5"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs text-ink/40">Shipment</div>
                    <div className="font-semibold">{result}</div>
                  </div>
                  <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700">Arriving 1:00–3:00 PM</span>
                </div>
                <ol className="mt-6 space-y-5">
                  {trackEvents.map((ev, i) => (
                    <motion.li
                      key={ev.title}
                      initial={{ opacity: 0, x: -14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.15 + i * 0.1, ease }}
                      className="relative flex gap-4"
                    >
                      {i < trackEvents.length - 1 && <span className="absolute top-9 left-[17px] h-[calc(100%-12px)] w-px bg-ink/10" />}
                      <span className={cn("relative grid size-9 shrink-0 place-items-center rounded-full", ev.live ? "bg-brand text-white" : "bg-cream text-ink/60")}>
                        <ev.icon className="size-4" />
                      </span>
                      <div className="flex-1">
                        <div className="flex justify-between gap-3">
                          <span className="font-medium">{ev.title}</span>
                          <span className="text-xs text-ink/40">{ev.t}</span>
                        </div>
                        <div className="text-sm text-ink/50">{ev.place}</div>
                      </div>
                    </motion.li>
                  ))}
                </ol>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}


/* ───────── Testimonials ───────── */
export function Testimonials() {
  const row = [...testimonials, ...testimonials]
  return (
    <section className="overflow-hidden bg-cream py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>Loved by shippers</Eyebrow>
            <h2 className="mt-5 text-5xl leading-[0.95] font-semibold tracking-[-0.04em] md:text-7xl">
              <SplitHeading text="Trusted on every route." italic={[2, 3]} />
            </h2>
          </div>
          <Reveal className="flex items-center gap-4">
            <div className="flex">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="size-5 fill-brand text-brand" />)}</div>
            <div className="text-sm text-ink/60"><b className="text-ink">4.9/5</b> from 38,000+ deliveries</div>
          </Reveal>
        </div>
      </div>

      <div className="mask-fade-x group mt-16 flex overflow-hidden">
        <div className="animate-marquee flex shrink-0 gap-5 pr-5 [animation-duration:60s] group-hover:[animation-play-state:paused]">
          {row.map((t, i) => (
            <figure key={i} className="flex w-[360px] shrink-0 flex-col justify-between rounded-[12px] bg-white p-7 shadow-[0_1px_0_rgba(0,0,0,.04)] md:w-[420px]">
              <Quote className="size-8 text-brand" />
              <blockquote className="mt-5 text-lg leading-snug tracking-tight">{t.text}</blockquote>
              <figcaption className="mt-8 flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-full bg-brand text-sm font-semibold text-white">
                  {t.name.split(" ").map((n) => n[0]).join("")}
                </span>
                <div>
                  <div className="font-semibold">{t.name}</div>
                  <div className="text-sm text-ink/50">{t.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ───────── FAQ ───────── */
export function FAQ() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="bg-cream pb-28 md:pb-36">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="mt-5 text-5xl leading-[0.95] font-semibold tracking-[-0.04em] md:text-6xl">
            <SplitHeading text="Questions, answered." italic={[1]} />
          </h2>
          <p className="mt-6 max-w-sm text-ink/60">Can’t find what you need? Our dispatch team answers 24/7 — average response under 2 minutes.</p>
          <a href="mailto:hello@beyondborderscargo.com" className="mt-6 inline-flex items-center gap-2 border-b border-ink pb-1 text-sm font-semibold">
            <Mail className="size-4" /> hello@beyondborderscargo.com
          </a>
        </div>
        <div className="divide-y divide-ink/10 border-y border-ink/10">
          {faqs.map((f, i) => (
            <div key={f.q}>
              <button onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-6 py-6 text-left">
                <span className="text-lg font-medium tracking-tight md:text-xl">{f.q}</span>
                <motion.span animate={{ rotate: open === i ? 45 : 0 }} className={cn("grid size-10 shrink-0 place-items-center rounded-full transition-colors", open === i ? "bg-brand" : "bg-white")}>
                  <Plus className="size-4" />
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease }} className="overflow-hidden">
                    <p className="max-w-2xl pb-6 text-ink/60">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ───────── CTA ───────── */
export function CTA() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"])
  const scale = useTransform(scrollYProgress, [0, 0.45], [0.95, 1])
  return (
    <section ref={ref} className="bg-cream px-3 pt-4 pb-3 sm:px-5 sm:pb-5">
      <motion.div style={{ scale }} className="relative mx-auto min-h-[640px] overflow-hidden rounded-[12px] bg-sand ring-1 ring-ink/5">
        <motion.img style={{ y }} src={media.mountain} alt="Delivery truck on a mountain highway" className="absolute inset-0 h-[120%] w-full -translate-y-[8%] object-cover object-[72%_50%]" />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/85 to-white/0" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-white/60 to-transparent" />

        <div className="relative z-10 flex min-h-[640px] max-w-2xl flex-col justify-center p-8 md:p-16">
          <Eyebrow>Global logistics. Limitless possibilities.</Eyebrow>
          <h2 className="mt-6 text-6xl leading-[0.92] font-semibold tracking-[-0.045em] text-ink md:text-7xl xl:text-8xl">
            <SplitHeading text="Ready when your freight is." italic={[3, 4]} />
          </h2>
          <Reveal>
            <p className="mt-6 max-w-md text-lg text-ink/65">Instant all-in quote, a guaranteed 2-hour window, and nothing to pay until the truck arrives.</p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Magnetic strength={0.2}>
                <button onClick={() => scrollToId("book")} className="group flex items-center gap-3 rounded-full bg-brand py-2 pr-2 pl-7 text-sm font-semibold text-white shadow-[0_20px_50px_-15px_rgba(0,75,173,.6)] transition hover:bg-brand-2">
                  Book a delivery
                  <span className="grid size-11 place-items-center rounded-full bg-white text-brand transition-transform duration-500 group-hover:rotate-45">
                    <ArrowUpRight className="size-5" />
                  </span>
                </button>
              </Magnetic>
              <a href="tel:+18005550148" className="flex items-center gap-2 rounded-full bg-white px-6 py-[18px] text-sm font-semibold text-ink ring-1 ring-ink/10 transition hover:ring-brand">
                <Phone className="size-4 text-brand" /> (800) 555-0148
              </a>
            </div>
            <div className="mt-12 grid max-w-lg grid-cols-3 gap-3">
              {[
                ["99.2%", "On-time arrival"],
                ["48", "States covered"],
                ["24/7", "Live dispatch"],
              ].map(([a, b]) => (
                <div key={b} className="glass-light rounded-[12px] p-4">
                  <div className="text-2xl font-semibold tracking-tight text-brand">{a}</div>
                  <div className="text-xs text-ink/60">{b}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </motion.div>
    </section>
  )
}


/* ───────── Footer ───────── */
export function Footer() {
  const cols = {
    Services: [["Scheduled delivery", "services"], ["Full truckload", "services"], ["White-glove", "services"], ["Refrigerated", "services"], ["Expedited same-day", "services"]],
    Company: [["How it works", "process"], ["Our fleet", "fleet"], ["Coverage map", "coverage"], ["Drive with us", null], ["Careers", null]],
    Support: [["Track shipment", "track"], ["Book a delivery", "book"], ["FAQ", "faq"], ["Claims", null], ["Business accounts", null]],
  }
  const contacts = [
    [Phone, "24/7 dispatch", "(800) 555-0148", "tel:+18005550148"],
    [Mail, "Email us", "hello@beyondborderscargo.com", "mailto:hello@beyondborderscargo.com"],
    [MapPinned, "Headquarters", "2100 Ross Ave, Dallas, TX", "#"],
  ]
  return (
    <footer className="relative overflow-hidden bg-cream text-ink">
      {/* decorative dotted grid + glow */}
      <div className="pointer-events-none absolute inset-0 opacity-60 [background-image:radial-gradient(rgba(11,11,12,.08)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,transparent,#000_30%,#000)]" />
      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-[420px] w-[900px] -translate-x-1/2 rounded-full bg-brand/20 blur-[120px]" />

      {/* live route line with a truck travelling between hubs */}
      <div className="relative border-b border-ink/5 bg-white">
        <div className="mx-auto max-w-7xl px-8 pt-10 pb-12 sm:px-12">
          <div className="relative h-10">
            <div className="absolute inset-x-0 top-4 h-[2px] rounded-full bg-ink/10" />
            <div className="absolute top-4 left-0 h-[2px] rounded-full bg-gradient-to-r from-brand to-lime animate-[route-fill_14s_ease-in-out_infinite]" />
            {["Los Angeles", "Dallas", "Chicago", "New York"].map((c, i, arr) => (
              <div key={c} className="absolute top-4" style={{ left: `${(i / (arr.length - 1)) * 100}%` }}>
                <span className="block size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-white bg-brand shadow-[0_0_0_4px_rgba(0,75,173,.12)]" />
                <span className={cn("absolute top-4 text-[11px] font-semibold tracking-[0.2em] whitespace-nowrap text-ink/50 uppercase", i === 0 ? "left-0 -translate-x-2" : i === arr.length - 1 ? "right-0 translate-x-2" : "left-0 -translate-x-1/2")}>{c}</span>
              </div>
            ))}
            <div className="absolute top-4 animate-[route-truck_14s_ease-in-out_infinite]">
              <div className="flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full bg-white py-1.5 pr-3.5 pl-1.5 text-xs font-semibold whitespace-nowrap shadow-[0_12px_30px_-10px_rgba(0,75,173,.45)] ring-1 ring-ink/5">
                <span className="grid size-7 place-items-center rounded-full bg-brand text-white">
                  <Truck className="size-3.5" />
                </span>
                BB-48213 · on time
                <span className="size-1.5 rounded-full bg-lime" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl px-5 pt-20 sm:px-8">
        {/* contact tiles */}
        <div className="grid gap-3 md:grid-cols-3">
          {contacts.map(([Icon, k, v, href]) => (
            <a key={k} href={href} className="group flex items-center gap-4 rounded-[12px] bg-white p-5 ring-1 ring-ink/5 transition hover:-translate-y-1 hover:shadow-[0_24px_50px_-24px_rgba(11,11,12,.3)]">
              <span className="grid size-12 shrink-0 place-items-center rounded-[12px] bg-brand/10 text-brand transition group-hover:bg-brand group-hover:text-white">
                <Icon className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-semibold tracking-wider text-ink/50 uppercase">{k}</span>
                <span className="block truncate text-lg font-semibold tracking-tight">{v}</span>
              </span>
              <ArrowUpRight className="ml-auto size-5 shrink-0 text-ink/30 transition group-hover:rotate-45 group-hover:text-ink" />
            </a>
          ))}
        </div>

        <div className="mt-16 grid gap-14 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <Logo className="h-24" />
            <p className="mt-5 max-w-sm text-ink/60">Premium truck delivery across all 48 contiguous states. Booked in a minute, delivered on the dot.</p>
            <div className="mt-8 rounded-[12px] bg-white p-5 ring-1 ring-ink/5">
              <div className="text-sm font-semibold">Rate drops & capacity alerts</div>
              <div className="mt-1 text-xs text-ink/50">One short email a month. No spam.</div>
              <form onSubmit={(e) => e.preventDefault()} className="mt-4 flex rounded-full bg-cream p-1.5 ring-1 ring-ink/5 focus-within:ring-brand">
                <input type="email" placeholder="you@company.com" className="min-w-0 flex-1 bg-transparent px-4 text-sm outline-none placeholder:text-ink/40" />
                <button className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand hover:text-white">Subscribe</button>
              </form>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {Object.entries(cols).map(([h, items]) => (
              <div key={h}>
                <div className="flex items-center gap-2 text-xs font-semibold tracking-widest text-ink/40 uppercase">
                  <span className="size-1.5 rounded-full bg-brand" /> {h}
                </div>
                <ul className="mt-5 space-y-3">
                  {items.map(([label, id]) => (
                    <li key={label}>
                      <button onClick={() => id && scrollToId(id)} className="group inline-flex items-center gap-1 text-ink/70 transition hover:text-ink">
                        <span className="h-px w-0 bg-brand transition-all duration-300 group-hover:w-3" />
                        {label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* trust badges */}
        <div className="mt-16 flex flex-wrap items-center gap-3">
          {["FMCSA licensed", "DOT 3184402", "EPA SmartWay partner", "$100k cargo insured", "BBB A+"].map((b) => (
            <span key={b} className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-ink/70 ring-1 ring-ink/5">
              <CheckCircle2 className="size-3.5 text-brand" /> {b}
            </span>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-ink/10 py-8 text-sm text-ink/50">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="flex items-center gap-2">
              <span className="pulse-dot relative size-2 rounded-full bg-emerald-500 text-emerald-500" /> All systems operational
            </span>
            <span>© {new Date().getFullYear()} Beyond Borders & Cargo LLC</span>
            <a href="#" className="hover:text-ink">Privacy</a>
            <a href="#" className="hover:text-ink">Terms of carriage</a>
          </div>
          <div className="flex gap-2">
            {[faInstagram, faLinkedinIn, faXTwitter, faYoutube].map((ic, i) => (
              <a key={i} href="#" className="grid size-10 place-items-center rounded-full bg-white text-ink/70 ring-1 ring-ink/5 transition hover:-translate-y-0.5 hover:bg-brand hover:text-white">
                <FontAwesomeIcon icon={ic} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
