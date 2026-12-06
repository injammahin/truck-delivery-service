import { useEffect, useMemo, useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { Truck, ArrowRight } from "lucide-react"
import { usOutline, cities, routes } from "@/data"
import { Eyebrow, SplitHeading, Reveal, ease } from "./ui"
import { cn } from "@/lib/utils"

const K = 20
const COS = Math.cos((38 * Math.PI) / 180)
const proj = ([lon, lat]) => [(lon + 125) * K * COS + 10, (49.8 - lat) * K + 10]
const W = 940
const H = 520
const HUBS = ["CHI", "DAL", "DEN", "ATL", "NYC", "LA"]

function inside([x, y], poly) {
  let c = false
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i]
    const [xj, yj] = poly[j]
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c
  }
  return c
}

function arc(a, b) {
  const [x1, y1] = proj(cities[a].c)
  const [x2, y2] = proj(cities[b].c)
  const mx = (x1 + x2) / 2
  const my = (y1 + y2) / 2 - Math.hypot(x2 - x1, y2 - y1) * 0.22
  return `M${x1},${y1} Q${mx},${my} ${x2},${y2}`
}

function roadMiles(a, b) {
  const [lo1, la1] = cities[a].c.map((v) => (v * Math.PI) / 180)
  const [lo2, la2] = cities[b].c.map((v) => (v * Math.PI) / 180)
  const h = Math.sin((la2 - la1) / 2) ** 2 + Math.cos(la1) * Math.cos(la2) * Math.sin((lo2 - lo1) / 2) ** 2
  return Math.round(3959 * 2 * Math.asin(Math.sqrt(h)) * 1.18)
}

const lanes = routes.map(([a, b]) => {
  const mi = roadMiles(a, b)
  return { a, b, id: a + b, d: arc(a, b), mi, days: Math.max(1, Math.ceil(mi / 550)) }
})

export default function Coverage() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const poly = useMemo(() => usOutline.map(proj), [])
  const pts = useMemo(() => Object.values(cities).map((c) => proj(c.c)), [])
  const dots = useMemo(() => {
    const out = []
    const step = 10
    for (let y = 0; y < H; y += step)
      for (let x = 0; x < W; x += step)
        if (inside([x, y], poly)) {
          const near = Math.min(...pts.map(([px, py]) => Math.hypot(px - x, py - y)))
          out.push([x, y, near])
        }
    return out
  }, [poly, pts])

  useEffect(() => {
    if (paused) return
    const t = setInterval(() => setActive((i) => (i + 1) % lanes.length), 2800)
    return () => clearInterval(t)
  }, [paused])

  const lane = lanes[active]
  const [ax, ay] = proj(cities[lane.a].c)
  const [bx, by] = proj(cities[lane.b].c)

  return (
    <section id="coverage" className="relative overflow-hidden bg-cream pt-24 pb-12 text-ink md:pt-32 md:pb-16">
      <div className="pointer-events-none absolute -top-40 right-0 size-[600px] rounded-full bg-brand/10 blur-[160px]" />
      <div className="pointer-events-none absolute bottom-0 -left-40 size-[500px] rounded-full bg-lime/10 blur-[160px]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-end gap-8 md:grid-cols-2">
          <div>
            <Eyebrow>Coverage</Eyebrow>
            <h2 className="mt-5 text-3xl leading-[0.95] font-semibold tracking-[-0.04em] md:text-[2.75rem]">
              <SplitHeading text="Coast to coast. Door to door." italic={[3, 4, 5]} />
            </h2>
          </div>
          <Reveal className="max-w-md text-ink/60 md:justify-self-end">
            28 hubs and 3,400+ vetted drivers across the lower 48 — so your pickup window is never more than a few hours away.
          </Reveal>
        </div>

        <Reveal className="mt-12 grid overflow-hidden rounded-[12px] bg-white shadow-[0_50px_120px_-60px_rgba(11,26,51,.45)] ring-1 ring-ink/[.06] lg:grid-cols-[1fr_340px]">
          {/* Map */}
          <div className="relative bg-[radial-gradient(90%_70%_at_50%_40%,#ffffff_0%,#f5f8fd_100%)] p-4 md:p-8">
            <div className="flex items-center justify-between px-2">
              <div className="flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold shadow-sm ring-1 ring-ink/[.06]">
                <span className="pulse-dot relative size-2 rounded-full bg-emerald-500 text-emerald-500" /> Live network
              </div>
              <div className="hidden items-center gap-4 text-[11px] text-ink/55 sm:flex">
                <span className="flex items-center gap-1.5"><span className="size-2.5 rounded-full border-2 border-white bg-brand shadow" /> Hub</span>
                <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-lime" /> City</span>
                <span className="flex items-center gap-1.5"><span className="h-0.5 w-4 rounded bg-gradient-to-r from-brand to-lime" /> Active lane</span>
              </div>
            </div>

            <svg viewBox={`0 0 ${W} ${H}`} className="mt-2 h-auto w-full">
              <defs>
                <linearGradient id="cv-rt" gradientUnits="userSpaceOnUse" x1={ax} y1={ay} x2={bx} y2={by}>
                  <stop offset="0" stopColor="#004BAD" />
                  <stop offset="1" stopColor="#7ed956" />
                </linearGradient>
                <radialGradient id="cv-glow">
                  <stop offset="0" stopColor="#004BAD" stopOpacity=".35" />
                  <stop offset="1" stopColor="#004BAD" stopOpacity="0" />
                </radialGradient>
                <filter id="cv-blur" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="4" />
                </filter>
                <filter id="cv-shadow" x="-30%" y="-60%" width="160%" height="220%">
                  <feDropShadow dx="0" dy="4" stdDeviation="5" floodColor="#0b1a33" floodOpacity=".16" />
                </filter>
              </defs>

              {/* dotted land, denser tint near cities */}
              {dots.map(([x, y, n], i) => (
                <circle key={i} cx={x} cy={y} r={n < 45 ? 2 : 1.6} fill={n < 45 ? "rgba(0,75,173,.32)" : n < 90 ? "rgba(0,75,173,.16)" : "rgba(11,26,51,.1)"} />
              ))}

              {/* all lanes, quiet */}
              {lanes.map((l, i) => (
                <g key={l.id}>
                  <motion.path
                    d={l.d}
                    fill="none"
                    stroke={i === active ? "transparent" : "rgba(0,75,173,.22)"}
                    strokeWidth={1.4}
                    strokeDasharray="3 5"
                    strokeLinecap="round"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.2 + i * 0.05 }}
                  />
                  <circle r={2.6} fill="#7ed956" opacity={i === active ? 0 : 0.9}>
                    <animateMotion dur={`${6 + (i % 4)}s`} begin={`${i * 0.5}s`} repeatCount="indefinite" path={l.d} />
                  </circle>
                </g>
              ))}

              {/* active lane */}
              <AnimatePresence mode="wait">
                <motion.g key={lane.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                  <motion.path d={lane.d} fill="none" stroke="url(#cv-rt)" strokeWidth={7} strokeLinecap="round" opacity={0.35} filter="url(#cv-blur)" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.1, ease }} />
                  <motion.path d={lane.d} fill="none" stroke="url(#cv-rt)" strokeWidth={3} strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.1, ease }} />
                  <g>
                    <circle r={11} fill="#ffffff" filter="url(#cv-shadow)" />
                    <circle r={7} fill="#004BAD" />
                    <circle r={2.5} fill="#7ed956" />
                    <animateMotion dur="2.6s" repeatCount="indefinite" path={lane.d} />
                  </g>
                </motion.g>
              </AnimatePresence>

              {/* cities */}
              {Object.entries(cities).map(([k, c], i) => {
                const [x, y] = proj(c.c)
                const hub = HUBS.includes(k)
                const onLane = k === lane.a || k === lane.b
                return (
                  <g key={k}>
                    {hub && (
                      <>
                        <circle cx={x} cy={y} r={24} fill="url(#cv-glow)" />
                        <circle cx={x} cy={y} r={7} fill="none" stroke="#004BAD" strokeWidth={1.5}>
                          <animate attributeName="r" values="7;20" dur="2.4s" begin={`${i * 0.3}s`} repeatCount="indefinite" />
                          <animate attributeName="opacity" values=".5;0" dur="2.4s" begin={`${i * 0.3}s`} repeatCount="indefinite" />
                        </circle>
                      </>
                    )}
                    <circle cx={x} cy={y} r={hub ? 6.5 : onLane ? 5 : 3.8} fill={hub ? "#004BAD" : "#7ed956"} stroke="#ffffff" strokeWidth={2.2} />
                    {(hub || onLane) && (
                      <g filter="url(#cv-shadow)">
                        <rect x={x + 12} y={y - 25} rx={11} width={c.name.length * 6.4 + 22} height={22} fill={onLane ? "#0b1a33" : "#ffffff"} />
                        <text x={x + 23} y={y - 10} fontSize="11" fontWeight="600" fill={onLane ? "#ffffff" : "rgba(11,26,51,.85)"}>
                          {c.name}
                        </text>
                      </g>
                    )}
                  </g>
                )
              })}
            </svg>
          </div>

          {/* Lane feed */}
          <div className="relative border-t border-ink/[.06] lg:border-t-0 lg:border-l" onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
            <div className="flex flex-col lg:absolute lg:inset-0">
            <div className="flex items-center justify-between px-6 pt-6 pb-4">
              <div>
                <div className="text-sm font-semibold">Busiest lanes</div>
                <div className="text-xs text-ink/50">Hover a lane to trace it</div>
              </div>
              <span className="rounded-full bg-brand/10 px-2.5 py-1 text-[11px] font-semibold text-brand">{lanes.length} live</span>
            </div>
            <div className="max-h-[320px] min-h-0 flex-1 space-y-1 overflow-y-auto lg:max-h-none px-3 pb-3" data-lenis-prevent>
              {lanes.map((l, i) => (
                <button
                  key={l.id}
                  onPointerEnter={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className={cn("relative flex w-full items-center gap-3 rounded-[12px] px-3 py-2.5 text-left transition", i === active ? "text-white" : "hover:bg-cream")}
                >
                  {i === active && <motion.span layoutId="cv-lane" className="absolute inset-0 rounded-[12px] bg-gradient-to-br from-brand to-[#0a3a85]" transition={{ duration: 0.4, ease }} />}
                  <span className={cn("relative grid size-8 shrink-0 place-items-center rounded-full", i === active ? "bg-lime text-ink" : "bg-cream text-brand")}>
                    <Truck className="size-3.5" />
                  </span>
                  <span className="relative min-w-0 flex-1">
                    <span className="flex items-center gap-1.5 truncate text-[13px] font-semibold">
                      {cities[l.a].name} <ArrowRight className="size-3 shrink-0 opacity-60" /> {cities[l.b].name}
                    </span>
                    <span className={cn("text-[11px]", i === active ? "text-white/65" : "text-ink/45")}>
                      {l.mi.toLocaleString()} mi · {l.days} day{l.days > 1 ? "s" : ""}
                    </span>
                  </span>
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-px border-t border-ink/[.06] bg-ink/[.06]">
              {[
                ["28", "Regional hubs"],
                ["3.4k", "Vetted drivers"],
                ["< 4h", "Avg. pickup"],
                ["24/7", "Live dispatch"],
              ].map(([a, b]) => (
                <div key={b} className="bg-white px-6 py-4">
                  <div className="text-xl font-semibold tracking-tight text-brand">{a}</div>
                  <div className="text-[11px] text-ink/50">{b}</div>
                </div>
              ))}
            </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
