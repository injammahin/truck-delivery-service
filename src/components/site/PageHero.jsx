import { motion } from "motion/react"
import { ChevronRight } from "lucide-react"
import { navigate } from "@/lib/router"
import { ease } from "./ui"

/** Premium banner used at the top of every inner page. */
export default function PageHero({ crumb, eyebrow, title, italic, sub, image, children, tall = false }) {
  return (
    <section className="relative overflow-hidden bg-ink">
      <motion.img
        src={image}
        alt=""
        initial={{ scale: 1.12, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.6, ease }}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#06122a]/92 via-[#06122a]/70 to-[#06122a]/30" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#06122a]/60 to-transparent" />
      <div className="pointer-events-none absolute -bottom-40 -left-20 size-[520px] rounded-full bg-brand/30 blur-[140px]" />

      <div className={`relative mx-auto max-w-7xl px-5 pt-[136px] sm:px-8 ${tall ? "pb-28 md:pb-32" : "pb-20 md:pb-24"}`}>
        <motion.nav initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }} className="flex items-center gap-1.5 text-xs font-medium text-white/55">
          <button onClick={() => navigate("/")} className="hover:text-white">Home</button>
          <ChevronRight className="size-3.5" />
          <span className="text-white/90">{crumb}</span>
        </motion.nav>

        <div className="mt-8 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7, ease }}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white/85 backdrop-blur"
          >
            <span className="size-1.5 rounded-full bg-lime" /> {eyebrow}
          </motion.div>
          <h1 className="mt-6 overflow-hidden text-[2.1rem] leading-[1.02] font-semibold tracking-[-0.035em] text-white sm:text-[2.6rem] xl:text-[3.1rem]">
            <motion.span initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ delay: 0.15, duration: 1, ease }} className="inline-block">
              {title} {italic && <span className="text-gradient pr-[0.05em] font-serif font-normal italic">{italic}</span>}
            </motion.span>
          </h1>
          {sub && (
            <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.8, ease }} className="mt-5 max-w-xl text-[17px] leading-relaxed text-white/70">
              {sub}
            </motion.p>
          )}
        </div>
        {children && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.8, ease }} className="mt-10">
            {children}
          </motion.div>
        )}
      </div>
    </section>
  )
}

/** Compact stat strip for page banners. */
export function HeroStats({ items }) {
  return (
    <div className="grid max-w-3xl grid-cols-2 gap-y-4 border-t border-white/15 pt-6 sm:grid-cols-4">
      {items.map(([a, b], i) => (
        <div key={b} className={i ? "sm:border-l sm:border-white/15 sm:pl-6" : ""}>
          <div className="text-2xl font-semibold tracking-tight text-white">{a}</div>
          <div className="text-xs text-white/55">{b}</div>
        </div>
      ))}
    </div>
  )
}
