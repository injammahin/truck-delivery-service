import { useEffect, useState } from "react"
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "motion/react"
import { Menu, X, ArrowUpRight, Phone } from "lucide-react"
import { Logo, scrollToId, ease } from "./ui"
import { cn } from "@/lib/utils"
import { navigate, useRoute } from "@/lib/router"

const links = [
  ["Services", "/services"],
  ["Fleet", "/fleet"],
  ["Coverage", "/coverage"],
  ["How it works", "/how-it-works"],
  ["Track", "/track"],
  ["FAQ", "/faq"],
]

export default function Nav() {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const { path } = useRoute()

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(y > 40)
    setHidden(y > 600 && y > prev && !open)
  })

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : ""
  }, [open])

  const go = (to) => {
    setOpen(false)
    navigate(to)
  }

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: hidden ? -110 : 0, opacity: 1 }}
        transition={{ duration: 0.6, ease }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b bg-white transition-shadow duration-500",
          scrolled ? "border-ink/10 shadow-[0_10px_40px_-20px_rgba(11,11,12,.25)]" : "border-ink/5"
        )}
      >
        <nav className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
          <button onClick={() => scrollToId("top")} aria-label="Beyond Borders & Cargo home">
            <Logo />
          </button>

          <ul className="hidden items-center gap-1 lg:flex">
            {links.map(([label, to]) => {
              const on = path === to
              return (
                <li key={to}>
                  <button
                    onClick={() => go(to)}
                    className={cn("relative rounded-full px-4 py-2 text-sm font-medium transition hover:text-ink", on ? "text-ink" : "text-ink/65 hover:bg-ink/5")}
                  >
                    {label}
                    {on && <motion.span layoutId="nav-active" className="absolute inset-x-4 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-brand to-lime" transition={{ duration: 0.45, ease }} />}
                  </button>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-2">
            <a href="tel:+18005550148" className="hidden items-center gap-2 px-3 text-sm font-medium text-ink/70 hover:text-ink md:flex">
              <Phone className="size-4" /> (800) 555-0148
            </a>
            <button
              onClick={() => go("/book")}
              className="group hidden items-center gap-2 rounded-full bg-brand py-2.5 pr-2.5 pl-5 text-sm font-semibold text-white transition hover:bg-brand-2 sm:flex"
            >
              Book delivery
              <span className="grid size-7 place-items-center rounded-full bg-lime text-ink transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight className="size-4" />
              </span>
            </button>
            <button onClick={() => setOpen(true)} className="grid size-11 place-items-center rounded-full bg-ink/5 text-ink lg:hidden" aria-label="Open menu">
              <Menu className="size-5" />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "circle(0% at 95% 4%)" }}
            animate={{ clipPath: "circle(150% at 95% 4%)" }}
            exit={{ clipPath: "circle(0% at 95% 4%)" }}
            transition={{ duration: 0.7, ease }}
            className="fixed inset-0 z-[60] flex flex-col bg-white px-6 pt-6 pb-10 text-ink"
          >
            <div className="flex items-center justify-between">
              <Logo />
              <button onClick={() => setOpen(false)} className="grid size-11 place-items-center rounded-full bg-ink/5" aria-label="Close menu">
                <X className="size-5" />
              </button>
            </div>
            <ul className="mt-10 space-y-1">
              {[["Home", "/"], ...links, ["Book a delivery", "/book"]].map(([label, to], i) => (
                <motion.li key={to} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.05, ease }}>
                  <button onClick={() => go(to)} className={cn("flex w-full items-baseline gap-4 py-1.5 text-left text-3xl font-semibold tracking-tight", path === to && "text-brand")}>
                    <span className="text-xs text-brand">0{i + 1}</span>
                    {label}
                  </button>
                </motion.li>
              ))}
            </ul>
            <div className="mt-auto text-sm text-ink/50">24/7 dispatch · (800) 555-0148</div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
