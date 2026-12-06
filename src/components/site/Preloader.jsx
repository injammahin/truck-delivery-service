import { useEffect, useState } from "react"
import { motion } from "motion/react"
import { TruckIllustration } from "./TruckIllustration"

const MIN_CRUISE = 2.2 // seconds the truck cruises before heading off

export default function Preloader({ onDone }) {
  const [phase, setPhase] = useState("enter") // enter → cruise → exit → reveal

  useEffect(() => {
    document.documentElement.style.overflow = "hidden"
    window.__lenis?.stop()
    let loaded = document.readyState === "complete"
    const onLoad = () => (loaded = true)
    window.addEventListener("load", onLoad)

    const timers = []
    timers.push(
      setTimeout(() => {
        const go = () => setPhase("exit")
        if (loaded) return go()
        window.addEventListener("load", go, { once: true })
        timers.push(setTimeout(go, 3500))
      }, (0.9 + MIN_CRUISE) * 1000)
    )
    return () => {
      timers.forEach(clearTimeout)
      window.removeEventListener("load", onLoad)
    }
  }, [])

  const truckX = phase === "enter" ? 0 : phase === "exit" || phase === "reveal" ? "125vw" : 0

  return (
    <motion.div
      animate={{ opacity: phase === "reveal" ? 0 : 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      onAnimationComplete={() => {
        if (phase !== "reveal") return
        document.documentElement.style.overflow = ""
        window.__lenis?.start()
        onDone()
      }}
      className="fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-white"
    >
      <div className="relative w-[min(520px,82vw)]">
        {/* truck */}
        <motion.div
          initial={{ x: "-110vw" }}
          animate={{ x: truckX }}
          transition={phase === "enter" ? { duration: 1.1, ease: [0.16, 1, 0.3, 1] } : { duration: 0.9, ease: [0.55, 0, 0.9, 0.4] }}
          onAnimationComplete={() => {
            if (phase === "enter") setPhase("cruise")
            else if (phase === "exit") setPhase("reveal")
          }}
          className="relative z-10"
        >
          {/* speed streaks */}
          {[34, 52, 70].map((t, i) => (
            <span
              key={t}
              className="pl-streak absolute h-[2px] rounded-full bg-gradient-to-l from-ink/25 to-transparent"
              style={{ top: `${t}%`, right: "102%", width: 70 - i * 14, animationDelay: `${i * 0.18}s` }}
            />
          ))}
          {/* exhaust */}
          {[0, 1, 2].map((i) => (
            <span key={i} className="pl-puff absolute size-3 rounded-full bg-ink/10" style={{ left: "67.5%", top: "1%", animationDelay: `${i * 0.35}s` }} />
          ))}
          <TruckIllustration />
        </motion.div>

        {/* ground shadow */}
        <div className="absolute inset-x-[4%] -bottom-1 h-3 rounded-[50%] bg-ink/15 blur-md" />
        {/* road */}
        <div className="absolute top-full left-1/2 mt-3 h-[2px] w-[140vw] -translate-x-1/2 overflow-hidden bg-ink/[.06]">
          <div className="pl-road absolute inset-0 [background:repeating-linear-gradient(90deg,rgba(11,26,51,.28)_0_40px,transparent_40px_90px)]" />
        </div>
      </div>
    </motion.div>
  )
}
