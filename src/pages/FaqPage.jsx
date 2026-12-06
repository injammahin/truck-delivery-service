import { useMemo, useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { Search, Plus, Phone, Mail, MessageSquareText } from "lucide-react"
import PageHero from "@/components/site/PageHero"
import { CTA } from "@/components/site/Sections"
import { Reveal, ease } from "@/components/site/ui"
import { faqs, media } from "@/data"
import { cn } from "@/lib/utils"

const cats = ["All", ...new Set(faqs.map((f) => f.c))]

export default function FaqPage() {
  const [cat, setCat] = useState("All")
  const [q, setQ] = useState("")
  const [open, setOpen] = useState(0)

  const list = useMemo(() => {
    const s = q.trim().toLowerCase()
    return faqs.filter((f) => (cat === "All" || f.c === cat) && (!s || (f.q + f.a).toLowerCase().includes(s)))
  }, [cat, q])

  return (
    <>
      <PageHero
        crumb="FAQ"
        eyebrow="Answers in seconds"
        title="Questions?"
        italic="We’ve got answers."
        sub="Everything about booking, pricing, coverage, insurance and tracking — or talk to a real human 24/7."
        image={media.warehouse}
      />

      <section className="bg-cream py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_340px]">
          <div>
            <label className="flex items-center gap-3 rounded-[12px] bg-white px-4 py-3.5 ring-1 ring-ink/[.06] focus-within:ring-brand">
              <Search className="size-4 text-ink/40" />
              <input value={q} onChange={(e) => { setQ(e.target.value); setOpen(0) }} placeholder="Search questions…" className="flex-1 bg-transparent text-sm outline-none placeholder:text-ink/35" />
            </label>

            <div className="mt-4 flex flex-wrap gap-2">
              {cats.map((c) => (
                <button key={c} onClick={() => { setCat(c); setOpen(0) }} className={cn("relative rounded-full px-4 py-2 text-xs font-semibold transition", cat === c ? "text-white" : "bg-white text-ink/65 ring-1 ring-ink/[.06] hover:text-ink")}>
                  {cat === c && <motion.span layoutId="faq-cat" className="absolute inset-0 rounded-full bg-brand" transition={{ duration: 0.4, ease }} />}
                  <span className="relative">{c}</span>
                </button>
              ))}
            </div>

            <div className="mt-8 divide-y divide-ink/[.08] rounded-[12px] bg-white px-6 ring-1 ring-ink/[.06]">
              {list.length === 0 && <p className="py-10 text-center text-sm text-ink/50">No questions match “{q}”.</p>}
              {list.map((f, i) => (
                <div key={f.q}>
                  <button onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-6 py-5 text-left">
                    <span>
                      <span className="text-[11px] font-semibold tracking-wider text-brand uppercase">{f.c}</span>
                      <span className="mt-1 block text-base font-semibold tracking-tight">{f.q}</span>
                    </span>
                    <motion.span animate={{ rotate: open === i ? 45 : 0 }} className={cn("grid size-8 shrink-0 place-items-center rounded-full transition", open === i ? "bg-brand text-white" : "bg-cream")}>
                      <Plus className="size-4" />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {open === i && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease }} className="overflow-hidden">
                        <p className="max-w-2xl pb-6 text-sm leading-relaxed text-ink/60">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>

          <Reveal>
            <aside className="sticky top-28 overflow-hidden rounded-[12px] bg-gradient-to-br from-brand to-[#0a3a85] p-7 text-white">
              <div className="pointer-events-none absolute -top-16 -right-16 size-48 rounded-full bg-lime/30 blur-3xl" />
              <MessageSquareText className="relative size-7 text-lime" />
              <h3 className="relative mt-5 text-xl font-semibold tracking-tight">Still have a question?</h3>
              <p className="relative mt-2 text-sm text-white/70">Dispatch answers in under 2 minutes, day or night.</p>
              <div className="relative mt-6 space-y-2">
                <a href="tel:+18005550148" className="flex items-center gap-3 rounded-[12px] bg-white/10 p-3 text-sm font-semibold hover:bg-white/15">
                  <Phone className="size-4 text-lime" /> (800) 555-0148
                </a>
                <a href="mailto:hello@beyondborderscargo.com" className="flex items-center gap-3 rounded-[12px] bg-white/10 p-3 text-sm font-semibold hover:bg-white/15">
                  <Mail className="size-4 text-lime" /> hello@beyondborderscargo.com
                </a>
              </div>
            </aside>
          </Reveal>
        </div>
      </section>

      <CTA />
    </>
  )
}
