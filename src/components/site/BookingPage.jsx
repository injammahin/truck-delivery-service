import { motion } from "motion/react"
import { ArrowLeft, Lock, Phone, ShieldCheck, Clock3, BadgeCheck, Star } from "lucide-react"
import Booking from "./Booking"
import { Logo, ease, goHome } from "./ui"
import { media } from "@/data"

export default function BookingPage({ prefill }) {
  return (
    <div className="min-h-screen bg-cream">
      {/* Minimal checkout header */}
      <header className="sticky top-0 z-50 border-b border-ink/5 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
          <button onClick={() => goHome()} aria-label="Back to home">
            <Logo />
          </button>
          <div className="hidden items-center gap-2 rounded-full bg-cream px-4 py-2 text-xs font-semibold text-ink/70 md:flex">
            <Lock className="size-3.5 text-brand" /> Secure booking · 256-bit encrypted
          </div>
          <div className="flex items-center gap-2">
            <a href="tel:+18005550148" className="hidden items-center gap-2 px-3 text-sm font-medium text-ink/70 hover:text-ink sm:flex">
              <Phone className="size-4" /> (800) 555-0148
            </a>
            <button onClick={() => goHome()} className="flex items-center gap-2 rounded-full bg-cream px-4 py-2.5 text-sm font-semibold ring-1 ring-ink/10 transition hover:bg-white">
              <ArrowLeft className="size-4" /> <span className="hidden sm:inline">Back to site</span>
            </button>
          </div>
        </div>
      </header>

      {/* Banner */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={media.heroPoster} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#06122a]/90 via-[#06122a]/70 to-[#06122a]/40" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-cream to-transparent" />
        </div>
        <div className="relative mx-auto max-w-7xl px-5 pt-14 pb-36 sm:px-8 md:pt-20 md:pb-44">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }} className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white/85 backdrop-blur">
              <span className="size-1.5 rounded-full bg-lime" /> Book a delivery appointment
            </div>
            <h1 className="mt-5 text-3xl leading-[1.02] font-semibold tracking-[-0.035em] text-white md:text-[2.75rem]">
              Your appointment, <span className="text-gradient font-serif font-normal italic">locked in.</span>
            </h1>
            <p className="mt-4 max-w-lg text-white/70">Six quick steps with live all-in pricing. Free rescheduling up to 12 hours before your window — and nothing to pay until pickup.</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.8, ease }}
            className="mt-8 flex flex-wrap gap-x-7 gap-y-3 text-sm text-white/75"
          >
            {[
              [ShieldCheck, "$100k cargo insured"],
              [Clock3, "Guaranteed 2-hr window"],
              [BadgeCheck, "FMCSA licensed carrier"],
              [Star, "4.9 from 38,000+ shippers"],
            ].map(([Icon, t]) => (
              <span key={t} className="flex items-center gap-2">
                <Icon className="size-4 text-lime" /> {t}
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Wizard overlaps the banner */}
      <div className="relative -mt-28 md:-mt-32">
        <Booking prefill={prefill} page />
      </div>

      <footer className="border-t border-ink/5 bg-white py-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 text-sm text-ink/50 sm:px-8">
          <span>© {new Date().getFullYear()} Beyond Borders & Cargo LLC · Global logistics. Limitless possibilities.</span>
          <span className="flex gap-5">
            <a href="#" className="hover:text-ink">Privacy</a>
            <a href="#" className="hover:text-ink">Terms of carriage</a>
            <a href="tel:+18005550148" className="hover:text-ink">Need help? (800) 555-0148</a>
          </span>
        </div>
      </footer>
    </div>
  )
}
