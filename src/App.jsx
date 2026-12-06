import { useEffect, useRef, useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import Lenis from "lenis"
import { useInView } from "react-intersection-observer"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faBolt, faWandMagicSparkles, faLayerGroup, faMoon, faSun } from "@fortawesome/free-solid-svg-icons"
import { faHeart } from "@fortawesome/free-regular-svg-icons"
import { faReact, faGithub } from "@fortawesome/free-brands-svg-icons"
import { Sparkles } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Toaster } from "@/components/ui/sonner"

const features = [
  { icon: faBolt, title: "Vite + React 19", text: "Instant dev server and fast builds." },
  { icon: faLayerGroup, title: "shadcn/ui + Tailwind v4", text: "Accessible components you own." },
  { icon: faWandMagicSparkles, title: "Motion, GSAP, AOS", text: "Animations for every use case." },
]

export default function App() {
  const [dark, setDark] = useState(false)
  const [show, setShow] = useState(true)
  const heroRef = useRef(null)
  const { ref: countRef, inView } = useInView({ triggerOnce: true })

  // Dark mode toggle
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark)
  }, [dark])

  // Lenis smooth scrolling
  useEffect(() => {
    const lenis = new Lenis()
    let id
    const raf = (time) => {
      lenis.raf(time)
      id = requestAnimationFrame(raf)
    }
    id = requestAnimationFrame(raf)
    return () => {
      cancelAnimationFrame(id)
      lenis.destroy()
    }
  }, [])

  // GSAP hero entrance
  useGSAP(
    () => {
      gsap.from(".gsap-word", { y: 40, opacity: 0, stagger: 0.12, duration: 0.8, ease: "power3.out" })
    },
    { scope: heroRef }
  )

  return (
    <div className="min-h-screen">
      <Toaster position="top-center" />

      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
          <div className="flex items-center gap-2 font-semibold">
            <FontAwesomeIcon icon={faReact} className="text-sky-500" spin />
            React Starter
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={() => setDark((d) => !d)} aria-label="Toggle theme">
              <FontAwesomeIcon icon={dark ? faSun : faMoon} />
            </Button>
            <Button variant="outline" size="sm" asChild>
              <a href="https://github.com" target="_blank" rel="noreferrer">
                <FontAwesomeIcon icon={faGithub} /> GitHub
              </a>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero — GSAP */}
      <section ref={heroRef} className="mx-auto max-w-6xl px-4 py-24 text-center">
        <Badge variant="secondary" className="mb-6">
          <Sparkles /> Ready to build
        </Badge>
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
          {"Start your next project".split(" ").map((w, i) => (
            <span key={i} className="gsap-word mr-3 inline-block">
              {w}
            </span>
          ))}
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-muted-foreground">
          Tailwind CSS, shadcn/ui, Font Awesome, Motion, GSAP, AOS and Lenis — all wired up.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button size="lg" onClick={() => toast.success("Toasts work via Sonner!")}>
            Show toast
          </Button>
          <Dialog>
            <DialogTrigger asChild>
              <Button size="lg" variant="outline">
                Open dialog
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>shadcn/ui Dialog</DialogTitle>
                <DialogDescription>Built on Radix UI, animated with tw-animate-css.</DialogDescription>
              </DialogHeader>
              <Input placeholder="Type something..." />
            </DialogContent>
          </Dialog>
        </div>
      </section>

      {/* Features — AOS */}
      <section className="mx-auto grid max-w-6xl gap-6 px-4 pb-24 md:grid-cols-3">
        {features.map((f, i) => (
          <div key={f.title} data-aos="fade-up" data-aos-delay={i * 120}>
            <Card className="h-full transition-shadow hover:shadow-lg">
              <CardHeader>
                <FontAwesomeIcon icon={f.icon} className="mb-2 text-2xl text-primary" />
                <CardTitle>{f.title}</CardTitle>
                <CardDescription>{f.text}</CardDescription>
              </CardHeader>
            </Card>
          </div>
        ))}
      </section>

      {/* Motion — interactive */}
      <section className="mx-auto max-w-6xl px-4 pb-24">
        <Card>
          <CardHeader>
            <CardTitle>Motion (Framer Motion)</CardTitle>
            <CardDescription>Hover, tap, drag and presence animations.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center gap-8">
            <motion.div
              drag
              dragConstraints={{ left: -50, right: 50, top: -20, bottom: 20 }}
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              className="flex size-20 cursor-grab items-center justify-center rounded-2xl bg-primary text-primary-foreground"
            >
              Drag me
            </motion.div>

            <Button variant="secondary" onClick={() => setShow((s) => !s)}>
              Toggle heart
            </Button>
            <AnimatePresence>
              {show && (
                <motion.span
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0 }}
                  className="text-4xl text-rose-500"
                >
                  <FontAwesomeIcon icon={faHeart} />
                </motion.span>
              )}
            </AnimatePresence>

            <div ref={countRef} className="ml-auto text-right">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6 }}
                className="text-3xl font-bold"
              >
                100%
              </motion.div>
              <p className="text-sm text-muted-foreground">in-view trigger</p>
            </div>
          </CardContent>
        </Card>
      </section>

      <footer className="border-t py-6 text-center text-sm text-muted-foreground">
        Edit <code className="rounded bg-muted px-1">src/App.jsx</code> to get started.
      </footer>
    </div>
  )
}
