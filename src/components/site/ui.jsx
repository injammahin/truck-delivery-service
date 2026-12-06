import { useEffect, useRef, useState } from "react"
import { motion, useMotionValue, useSpring, useTransform, animate, useInView } from "motion/react"
import { cn } from "@/lib/utils"
import { navigate, currentPath } from "@/lib/router"

export const ease = [0.22, 1, 0.36, 1]

// section id → its dedicated page (used when the section isn't on the current page)
const PAGE_FOR = { services: "/services", fleet: "/fleet", coverage: "/coverage", process: "/how-it-works", track: "/track", faq: "/faq", book: "/book" }

/** Go back to the landing page (optionally scrolling to a section there). */
export function goHome(id) {
  navigate("/")
  if (id) setTimeout(() => scrollToId(id), 400)
}

export function scrollToId(id) {
  // every "book" CTA opens the dedicated booking page
  if (id === "book") return navigate("/book")
  if (id === "top") {
    if (currentPath() !== "/") return navigate("/")
    if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1.2 })
    else window.scrollTo({ top: 0, behavior: "smooth" })
    return
  }
  const el = document.getElementById(id)
  if (!el) return PAGE_FOR[id] ? navigate(PAGE_FOR[id]) : goHome(id)
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -90, duration: 1.4 })
  else el.scrollIntoView({ behavior: "smooth" })
}

export function Reveal({ children, delay = 0, y = 40, className, as = "div" }) {
  const M = motion[as]
  return (
    <M
      initial={{ opacity: 0, y, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay, ease }}
      className={className}
    >
      {children}
    </M>
  )
}

/** Splits a headline into words that rise from a mask. */
export function SplitHeading({ text, className, delay = 0, italic = [] }) {
  return (
    <span className={className}>
      {text.split(" ").map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span
            className={cn("inline-block", italic.includes(i) && "text-gradient-dark pr-[0.04em] font-serif font-normal italic")}
            initial={{ y: "110%" }}
            whileInView={{ y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: delay + i * 0.06, ease }}
          >
            {w}&nbsp;
          </motion.span>
        </span>
      ))}
    </span>
  )
}

export function Eyebrow({ children, dark }) {
  return (
    <div className={cn("inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em]", dark ? "text-white/60" : "text-ink/50")}>
      <span className="size-1.5 rounded-full bg-brand" />
      {children}
    </div>
  )
}

/** 3D tilt wrapper that follows the pointer. */
export function Tilt({ children, className, max = 10, scale = 1.02 }) {
  const ref = useRef(null)
  const x = useMotionValue(0.5)
  const y = useMotionValue(0.5)
  const sx = useSpring(x, { stiffness: 180, damping: 18 })
  const sy = useSpring(y, { stiffness: 180, damping: 18 })
  const rotateY = useTransform(sx, [0, 1], [-max, max])
  const rotateX = useTransform(sy, [0, 1], [max, -max])
  const glareX = useTransform(sx, [0, 1], ["0%", "100%"])
  const glareY = useTransform(sy, [0, 1], ["0%", "100%"])
  const glare = useTransform([glareX, glareY], ([gx, gy]) => `radial-gradient(600px circle at ${gx} ${gy}, rgba(255,255,255,.55), transparent 40%)`)
  const [hover, setHover] = useState(false)

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - r.left) / r.width)
    y.set((e.clientY - r.top) / r.height)
  }
  const reset = () => {
    x.set(0.5)
    y.set(0.5)
    setHover(false)
  }

  return (
    <div style={{ perspective: 1200 }} className={className}>
      <motion.div
        ref={ref}
        onPointerMove={onMove}
        onPointerEnter={() => setHover(true)}
        onPointerLeave={reset}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        animate={{ scale: hover ? scale : 1 }}
        transition={{ duration: 0.4, ease }}
        className="relative h-full w-full"
      >
        {children}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[inherit] mix-blend-soft-light"
          style={{
            opacity: hover ? 0.6 : 0,
            background: glare,
          }}
        />
      </motion.div>
    </div>
  )
}

export function Counter({ value, decimals = 0, suffix = "", delay = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, value, { duration: 2.2, delay, ease, onUpdate: setV })
    return () => c.stop()
  }, [inView, value])
  return (
    <span ref={ref}>
      {v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </span>
  )
}

export function AnimatedNumber({ value, prefix = "$" }) {
  const [v, setV] = useState(value)
  const prev = useRef(value)
  useEffect(() => {
    const c = animate(prev.current, value, { duration: 0.6, ease, onUpdate: setV })
    prev.current = value
    return () => c.stop()
  }, [value])
  return (
    <>
      {prefix}
      {Math.round(v).toLocaleString()}
    </>
  )
}

export function Magnetic({ children, className, strength = 0.3 }) {
  const ref = useRef(null)
  const x = useSpring(0, { stiffness: 200, damping: 15 })
  const y = useSpring(0, { stiffness: 200, damping: 15 })
  return (
    <motion.div
      ref={ref}
      className={cn("inline-block", className)}
      style={{ x, y }}
      onPointerMove={(e) => {
        const r = ref.current.getBoundingClientRect()
        x.set((e.clientX - r.left - r.width / 2) * strength)
        y.set((e.clientY - r.top - r.height / 2) * strength)
      }}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      {children}
    </motion.div>
  )
}

export function PrimaryButton({ children, className, ...props }) {
  return (
    <button
      {...props}
      className={cn(
        "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-brand px-7 py-4 text-sm font-semibold text-white transition-[transform,box-shadow] duration-300 hover:shadow-[0_12px_40px_-8px_rgba(0,75,173,.7)] active:scale-[.98] disabled:cursor-not-allowed disabled:opacity-40",
        className
      )}
    >
      <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/50 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      <span className="relative flex items-center gap-2">{children}</span>
    </button>
  )
}

export function Logo({ className }) {
  return <img src="/images/logo.png" alt="Beyond Borders & Cargo LLC" className={cn("h-14 w-auto select-none", className)} draggable={false} />
}
