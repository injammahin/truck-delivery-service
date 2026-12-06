import { useEffect, useState } from "react"
import { motion } from "motion/react"

const MIN_CRUISE = 2.2 // seconds the truck cruises before heading off

function Wheel({ cx }) {
  return (
    <g>
      <circle cx={cx} cy={122} r={17} fill="#0b1a33" />
      <circle cx={cx} cy={122} r={14.5} fill="none" stroke="#1d2b47" strokeWidth="2" />
      <g className="pl-spin" style={{ transformOrigin: `${cx}px 122px` }}>
        <circle cx={cx} cy={122} r={9} fill="url(#pl-rim)" />
        {[0, 72, 144, 216, 288].map((a) => (
          <rect key={a} x={cx - 0.9} y={113.5} width={1.8} height={8} rx={0.9} fill="#8a98ad" transform={`rotate(${a} ${cx} 122)`} />
        ))}
        <circle cx={cx} cy={122} r={2.8} fill="#5d6b82" />
      </g>
    </g>
  )
}

function Truck() {
  return (
    <svg viewBox="0 0 400 145" className="h-auto w-full overflow-visible" aria-hidden>
      <defs>
        <linearGradient id="pl-box" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#e9eef5" />
        </linearGradient>
        <linearGradient id="pl-cab" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a74de" />
          <stop offset=".55" stopColor="#004bad" />
          <stop offset="1" stopColor="#003a87" />
        </linearGradient>
        <linearGradient id="pl-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e6f0fd" />
          <stop offset="1" stopColor="#9fbfe8" />
        </linearGradient>
        <radialGradient id="pl-rim" cx=".4" cy=".35" r=".8">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#aeb9c9" />
        </radialGradient>
        <linearGradient id="pl-chrome" x1="0" x2="1">
          <stop offset="0" stopColor="#9aa6b8" />
          <stop offset=".5" stopColor="#f4f7fb" />
          <stop offset="1" stopColor="#8995a8" />
        </linearGradient>
        <radialGradient id="pl-beam" cx="0" cy=".5" r="1">
          <stop offset="0" stopColor="#fff4c8" stopOpacity=".9" />
          <stop offset="1" stopColor="#fff4c8" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* headlight beam */}
      <ellipse cx="392" cy="88" rx="60" ry="14" fill="url(#pl-beam)" />

      {/* body bounces; wheels stay planted */}
      <g className="pl-bounce">
        {/* trailer */}
        <rect x="10" y="14" width="252" height="92" rx="5" fill="url(#pl-box)" stroke="#d3dce8" strokeWidth="1.2" />
        <rect x="10" y="14" width="252" height="6" rx="3" fill="#ffffff" opacity=".9" />
        {[58, 106, 154, 202].map((x) => (
          <line key={x} x1={x} y1="20" x2={x} y2="94" stroke="#e1e7ef" strokeWidth="1" />
        ))}
        <image href="/images/logo.png" x="46" y="26" width="180" height="62" preserveAspectRatio="xMidYMid meet" />
        <rect x="10" y="94" width="252" height="5" fill="#7ed956" />
        <rect x="10" y="99" width="252" height="4" fill="#004bad" />
        {Array.from({ length: 14 }).map((_, i) => (
          <rect key={i} x={16 + i * 17.5} y="104" width="9" height="2.4" fill={i % 2 ? "#ffffff" : "#e5484d"} />
        ))}
        <rect x="11" y="18" width="3" height="84" rx="1.5" fill="#c7d1de" />
        {/* side skirt + landing gear */}
        <rect x="128" y="108" width="104" height="9" rx="2" fill="#1c2740" />
        <rect x="244" y="106" width="4" height="16" fill="#2b3955" />
        {/* coupling */}
        <rect x="262" y="104" width="10" height="9" fill="#1c2740" />

        {/* exhaust stack */}
        <rect x="271" y="6" width="5" height="50" rx="2.5" fill="url(#pl-chrome)" />

        {/* cab */}
        <path d="M270 118 V42 Q270 30 282 30 H322 Q335 30 343 41 L366 72 Q371 78 380 80 Q390 82 390 93 V118 Z" fill="url(#pl-cab)" />
        <path d="M282 30 H322 Q335 30 343 41 L346 45 H282 Z" fill="#ffffff" opacity=".12" />
        <path d="M300 40 H321 Q329 40 334 47 L351 70 H300 Z" fill="url(#pl-glass)" />
        <path d="M304 44 L316 44 L306 66 L302 66 Z" fill="#ffffff" opacity=".5" />
        <line x1="296" y1="38" x2="296" y2="112" stroke="#003a87" strokeWidth="1.2" />
        <rect x="300" y="78" width="12" height="3" rx="1.5" fill="#cfe0f6" />
        <rect x="346" y="44" width="4" height="20" rx="2" fill="#0b1a33" />
        <path d="M270 104 H390 V110 H270 Z" fill="#7ed956" />
        {/* grille, light, bumper */}
        <rect x="383" y="94" width="6" height="12" rx="1.5" fill="#0b1a33" />
        <rect x="381" y="84" width="9" height="6" rx="2" fill="#fff6d6" />
        <rect x="371" y="112" width="23" height="9" rx="3" fill="#0b1a33" />
        {/* fender arcs */}
        <path d="M268 118 A24 24 0 0 1 314 118" fill="none" stroke="#0b1a33" strokeWidth="4" />
        <path d="M330 118 A24 24 0 0 1 376 118" fill="none" stroke="#0b1a33" strokeWidth="4" />

        {/* chassis */}
        <rect x="12" y="116" width="376" height="6" rx="3" fill="#0b1a33" />
      </g>

      {[52, 88, 291, 353].map((cx) => (
        <Wheel key={cx} cx={cx} />
      ))}
    </svg>
  )
}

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
          <Truck />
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
