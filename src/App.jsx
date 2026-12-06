import { useEffect, useState } from "react"
import Lenis from "lenis"
import { Toaster } from "sonner"
import Nav from "@/components/site/Nav"
import Hero from "@/components/site/Hero"
import Fleet from "@/components/site/Fleet"
import Coverage from "@/components/site/Coverage"
import BookingPage from "@/components/site/BookingPage"
import { Marquee, Services, Process, Showcase, Testimonials, FAQ, CTA, Footer } from "@/components/site/Sections"
import { scrollToId, isBookRoute } from "@/components/site/ui"
import Preloader from "@/components/site/Preloader"

export default function App() {
  const [prefill, setPrefill] = useState(null)
  const [loading, setLoading] = useState(true)
  const [bookPage, setBookPage] = useState(isBookRoute)

  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.09 })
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

  // simple hash routing: #/book = booking page
  useEffect(() => {
    const onHash = () => {
      setBookPage(isBookRoute())
      if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true })
      else window.scrollTo(0, 0)
    }
    window.addEventListener("hashchange", onHash)
    return () => window.removeEventListener("hashchange", onHash)
  }, [])

  const pick = (p) => {
    setPrefill({ ...p, _t: Date.now() })
    if (p.service) scrollToId("book")
  }

  return (
    <div className="bg-cream text-ink">
      <Toaster position="top-center" richColors closeButton />
      {loading && <Preloader onDone={() => setLoading(false)} />}
      {bookPage ? (
        <BookingPage prefill={prefill} />
      ) : (
        <>
          <Nav key={loading ? "nav-pre" : "nav"} />
          <main>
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
          </main>
          <Footer />
        </>
      )}
    </div>
  )
}
