import { useMemo, useState } from "react"
import { motion } from "motion/react"
import { usOutline, cities, routes } from "@/data"
import { Eyebrow, SplitHeading, Reveal, ease } from "./ui"

const K = 20
const COS = Math.cos((38 * Math.PI) / 180)
const proj = ([lon, lat]) => [(lon + 125) * K * COS + 10, (49.8 - lat) * K + 10]
const W = 940
const H = 520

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

export default function Coverage() {
  const [hover, setHover] = useState(null)
  const poly = useMemo(() => usOutline.map(proj), [])
  const dots = useMemo(() => {
    const out = []
    const step = 10
    for (let y = 0; y < H; y += step) for (let x = 0; x < W; x += step) if (inside([x, y], poly)) out.push([x, y])
    return out
  }, [poly])
  const paths = useMemo(() => routes.map(([a, b]) => ({ id: a + b, d: arc(a, b) })), [])

  return (
    <section id="coverage" className="relative overflow-hidden bg-cream py-28 text-ink md:py-36">
      <div className="pointer-events-none absolute -top-40 right-0 size-[600px] rounded-full bg-brand/10 blur-[160px]" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-end gap-8 md:grid-cols-2">
          <div>
            <Eyebrow>Coverage</Eyebrow>
            <h2 className="mt-5 text-5xl leading-[0.95] font-semibold tracking-[-0.04em] md:text-7xl">
              <SplitHeading text="Coast to coast. Door to door." italic={[3, 4, 5]} />
            </h2>
          </div>
          <Reveal className="max-w-md text-lg text-ink/60 md:justify-self-end">
            28 hubs and 3,400+ vetted drivers across the lower 48 — so your pickup window is never more than a few hours away.
          </Reveal>
        </div>

        <Reveal className="relative mt-14 rounded-[12px] bg-white p-4 shadow-[0_40px_100px_-50px_rgba(11,11,12,.3)] ring-1 ring-ink/5 md:p-10">
          <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full">
            <defs>
              <linearGradient id="rt" x1="0" x2="1">
                <stop offset="0" stopColor="#004BAD" stopOpacity=".1" />
                <stop offset=".5" stopColor="#7ed956" />
                <stop offset="1" stopColor="#004BAD" stopOpacity=".1" />
              </linearGradient>
              <radialGradient id="glow">
                <stop offset="0" stopColor="#004BAD" stopOpacity=".6" />
                <stop offset="1" stopColor="#004BAD" stopOpacity="0" />
              </radialGradient>
            </defs>

            {dots.map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r={1.6} fill="rgba(11,11,12,.14)" />
            ))}

            {paths.map((p, i) => (
              <g key={p.id}>
                <motion.path
                  d={p.d}
                  fill="none"
                  stroke="url(#rt)"
                  strokeWidth={2}
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.8, delay: 0.3 + i * 0.12, ease }}
                />
                <circle r={3.5} fill="#7ed956">
                  <animateMotion dur={`${5 + (i % 4)}s`} begin={`${i * 0.4}s`} repeatCount="indefinite" path={p.d} />
                </circle>
              </g>
            ))}

            {Object.entries(cities).map(([k, c], i) => {
              const [x, y] = proj(c.c)
              const hub = ["CHI", "DAL", "DEN", "ATL", "NYC", "LA"].includes(k)
              return (
                <g key={k} onPointerEnter={() => setHover(k)} onPointerLeave={() => setHover(null)} className="cursor-pointer">
                  {hub && <circle cx={x} cy={y} r={22} fill="url(#glow)" />}
                  <motion.circle
                    cx={x}
                    cy={y}
                    r={hub ? 6 : 4}
                    fill={hub ? "#004BAD" : "#7ed956"}
                    stroke="#ffffff"
                    strokeWidth={2}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.05, type: "spring" }}
                    style={{ transformOrigin: `${x}px ${y}px` }}
                  />
                  {(hover === k || hub) && (
                    <g>
                      <rect x={x + 10} y={y - 22} rx={7} width={c.name.length * 6.6 + 18} height={22} fill={hover === k ? "#004BAD" : "#ffffff"} />
                      <text x={x + 19} y={y - 7} fontSize="11" fontWeight="600" fill={hover === k ? "#ffffff" : "rgba(11,26,51,.8)"}>
                        {c.name}
                      </text>
                    </g>
                  )}
                </g>
              )
            })}
          </svg>

          <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
            {[
              ["28", "Regional hubs"],
              ["3.4k", "Vetted drivers"],
              ["< 4h", "Avg. pickup"],
              ["24/7", "Live dispatch"],
            ].map(([a, b]) => (
              <div key={b} className="rounded-[12px] bg-cream p-4">
                <div className="text-2xl font-semibold">{a}</div>
                <div className="text-xs text-ink/50">{b}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
