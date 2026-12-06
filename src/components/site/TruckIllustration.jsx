import { useId } from "react"

function Wheel({ cx, rimId, spinning = true }) {
  return (
    <g>
      <circle cx={cx} cy={122} r={17} fill="#0b1a33" />
      <circle cx={cx} cy={122} r={14.5} fill="none" stroke="#1d2b47" strokeWidth="2" />
      <g className={spinning ? "pl-spin" : undefined} style={{ transformOrigin: `${cx}px 122px` }}>
        <circle cx={cx} cy={122} r={9} fill={`url(#${rimId})`} />
        {[0, 72, 144, 216, 288].map((a) => (
          <rect key={a} x={cx - 0.9} y={113.5} width={1.8} height={8} rx={0.9} fill="#8a98ad" transform={`rotate(${a} ${cx} 122)`} />
        ))}
        <circle cx={cx} cy={122} r={2.8} fill="#5d6b82" />
      </g>
    </g>
  )
}

/** Branded vector truck shared by the preloader and the 2D fallback when WebGL is unavailable. */
export function TruckIllustration({ moving = true, className = "h-auto w-full overflow-visible" }) {
  const uid = useId().replace(/:/g, "")
  const boxId = `${uid}-box`
  const cabId = `${uid}-cab`
  const glassId = `${uid}-glass`
  const rimId = `${uid}-rim`
  const chromeId = `${uid}-chrome`
  const beamId = `${uid}-beam`

  return (
    <svg viewBox="0 0 400 145" className={className} aria-hidden>
      <defs>
        <linearGradient id={boxId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#e9eef5" />
        </linearGradient>
        <linearGradient id={cabId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a74de" />
          <stop offset=".55" stopColor="#004bad" />
          <stop offset="1" stopColor="#003a87" />
        </linearGradient>
        <linearGradient id={glassId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e6f0fd" />
          <stop offset="1" stopColor="#9fbfe8" />
        </linearGradient>
        <radialGradient id={rimId} cx=".4" cy=".35" r=".8">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#aeb9c9" />
        </radialGradient>
        <linearGradient id={chromeId} x1="0" x2="1">
          <stop offset="0" stopColor="#9aa6b8" />
          <stop offset=".5" stopColor="#f4f7fb" />
          <stop offset="1" stopColor="#8995a8" />
        </linearGradient>
        <radialGradient id={beamId} cx="0" cy=".5" r="1">
          <stop offset="0" stopColor="#fff4c8" stopOpacity=".9" />
          <stop offset="1" stopColor="#fff4c8" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* headlight beam */}
      <ellipse cx="392" cy="88" rx="60" ry="14" fill={`url(#${beamId})`} />

      {/* body bounces; wheels stay planted */}
      <g className={moving ? "pl-bounce" : undefined}>
        {/* trailer */}
        <rect x="10" y="14" width="252" height="92" rx="5" fill={`url(#${boxId})`} stroke="#d3dce8" strokeWidth="1.2" />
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
        <rect x="271" y="6" width="5" height="50" rx="2.5" fill={`url(#${chromeId})`} />

        {/* cab */}
        <path d="M270 118 V42 Q270 30 282 30 H322 Q335 30 343 41 L366 72 Q371 78 380 80 Q390 82 390 93 V118 Z" fill={`url(#${cabId})`} />
        <path d="M282 30 H322 Q335 30 343 41 L346 45 H282 Z" fill="#ffffff" opacity=".12" />
        <path d="M300 40 H321 Q329 40 334 47 L351 70 H300 Z" fill={`url(#${glassId})`} />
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
        <Wheel key={cx} cx={cx} rimId={rimId} spinning={moving} />
      ))}
    </svg>
  )
}

/** 2D animated highway scene shown automatically whenever WebGL is unavailable. */
export function TruckFallbackScene({ moving = true }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden bg-gradient-to-b from-[#e9f0fa] via-cream to-[#dde6f2]" aria-hidden>
      {/* distant rolling hills */}
      <svg viewBox="0 0 800 220" preserveAspectRatio="none" className="absolute inset-x-0 bottom-24 h-40 w-full opacity-80">
        <path d="M0 170 Q140 95 290 155 T590 140 T800 160 V220 H0 Z" fill="#d8e6d4" />
        <path d="M0 185 Q180 130 360 175 T720 160 L800 170 V220 H0 Z" fill="#c7dbbf" />
      </svg>

      {/* road surface */}
      <div className="absolute inset-x-0 bottom-0 h-28 bg-[#35363a]" />
      <div className="absolute inset-x-0 bottom-[110px] h-1 bg-white/85" />
      <div className="absolute inset-x-0 bottom-14 h-1 overflow-hidden">
        <div
          className={moving ? "pl-road absolute inset-0" : "absolute inset-0"}
          style={{ background: "repeating-linear-gradient(90deg,#004bad 0 36px,transparent 36px 90px)" }}
        />
      </div>

      {/* centered cruising truck */}
      <div className="absolute inset-x-0 bottom-[82px] flex justify-center px-8 pb-6 md:pb-8">
        <div className="relative w-[min(420px,82%)]">
          {moving && (
            <>
              {[34, 52, 70].map((top, i) => (
                <span
                  key={top}
                  className="pl-streak absolute h-[2px] rounded-full bg-gradient-to-l from-ink/25 to-transparent"
                  style={{ top: `${top}%`, right: "102%", width: 64 - i * 14, animationDelay: `${i * 0.18}s` }}
                />
              ))}
              {[0, 1, 2].map((i) => (
                <span key={i} className="pl-puff absolute size-3 rounded-full bg-ink/10" style={{ left: "67.5%", top: "1%", animationDelay: `${i * 0.35}s` }} />
              ))}
            </>
          )}
          <TruckIllustration moving={moving} />
          <div className="absolute inset-x-[4%] -bottom-1 h-3 rounded-[50%] bg-ink/25 blur-md" />
        </div>
      </div>
    </div>
  )
}
