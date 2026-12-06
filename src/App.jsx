import { useEffect, useState } from "react"
import Lenis from "lenis"
import { Toaster } from "sonner"
import Nav from "@/components/site/Nav"
import Hero from "@/components/site/Hero"
import Fleet from "@/components/site/Fleet"
import Coverage from "@/components/site/Coverage"
import BookingPage from "@/components/site/BookingPage"
import { Marquee, Services, Process, Showcase, Testimonials, FAQ, CTA, Footer } from "@/components/site/Sections"
import Preloader from "@/components/site/Preloader"
import ServicesPage from "@/pages/ServicesPage"
import FleetPage from "@/pages/FleetPage"
import CoveragePage from "@/pages/CoveragePage"
import HowItWorksPage from "@/pages/HowItWorksPage"
import TrackPage from "@/pages/TrackPage"
import FaqPage from "@/pages/FaqPage"
import { useRoute, navigate } from "@/lib/router"

const titles = {
  "/services": "Services",
  "/fleet": "Fleet",
  "/coverage": "Coverage",
  "/how-it-works": "How it works",
  "/track": "Track a shipment",
  "/faq": "FAQ",
  "/book": "Book a delivery",
}

export default function App() {
  const [prefill, setPrefill] = useState(null)
  const [loading, setLoading] = useState(true)
  const { path } = useRoute()

  // smooth scroll on desktop only; touch / mobile keeps fast native scrolling
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches
    if (!desktop) return
    const lenis = new Lenis({ lerp: 0.09, syncTouch: false })
    window.__lenis = lenis
    let id
    const raf = (t) => {
      lenis.raf(t)
      id = requestAnimationFrame(raf)
    }
    id = requestAnimationFrame(raf)
    return () => {
      cancelAnimationFrame(id)
      lenis.destroy()
      window.__lenis = null
    }
  }, [])

  // new page → start at the top
  useEffect(() => {
    if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true })
    else window.scrollTo(0, 0)
    document.title = titles[path] ? `${titles[path]} — Beyond Borders & Cargo LLC` : "Beyond Borders & Cargo LLC — Global Logistics. Limitless Possibilities."
  }, [path])

  const pick = (p) => {
    setPrefill({ ...p, _t: Date.now() })
    navigate("/book")
  }

  const pages = {
    "/services": <ServicesPage onPick={pick} />,
    "/fleet": <FleetPage onPick={pick} />,
    "/coverage": <CoveragePage onPick={pick} />,
    "/how-it-works": <HowItWorksPage />,
    "/track": <TrackPage />,
    "/faq": <FaqPage />,
  }

  return (
    <div className="bg-cream text-ink">
      <Toaster position="top-center" richColors closeButton />
      {loading && <Preloader onDone={() => setLoading(false)} />}
      {path === "/book" ? (
        <BookingPage prefill={prefill} />
      ) : (
        <>
          <Nav key={loading ? "nav-pre" : "nav"} />
          <main key={path}>
            {pages[path] || (
              <>
                <Hero key={loading ? "hero-pre" : "hero"} onQuickBook={(f) => setPrefill({ from: f.from || undefined, to: f.to || undefined, date: f.date || undefined, _t: Date.now() })} />
                <Marquee />
                <Services onPick={pick} />
                <Process />
                <Showcase />
                <Fleet onPick={pick} />
                <Coverage />
                <Testimonials />
                <FAQ />
                <CTA />
              </>
            )}
          </main>
          <Footer />
        </>
      )}
    </div>
  )
}
