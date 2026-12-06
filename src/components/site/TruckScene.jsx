import { useEffect, useRef, useState } from "react"
import * as THREE from "three"
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js"
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js"
import { motion } from "motion/react"
import { Truck, Gauge, MapPin, Thermometer } from "lucide-react"
import { ease } from "./ui"
import { TruckFallbackScene } from "./TruckIllustration"

const BG = 0xf3f6fb
const AMBER = 0x004bad
const SPEED = 18
const LOOP = 90 // length of the scrolling world strip

/* ───────── textures ───────── */
function sideTexture() {
  const c = document.createElement("canvas")
  c.width = 2048
  c.height = 1024
  const g = c.getContext("2d")
  const grd = g.createLinearGradient(0, 0, 0, 1024)
  grd.addColorStop(0, "#ffffff")
  grd.addColorStop(1, "#f1efea")
  g.fillStyle = grd
  g.fillRect(0, 0, 2048, 1024)
  // brand swoosh
  g.fillStyle = "#004BAD"
  g.beginPath()
  g.moveTo(0, 760)
  g.bezierCurveTo(700, 690, 1300, 860, 2048, 700)
  g.lineTo(2048, 1024)
  g.lineTo(0, 1024)
  g.fill()
  g.fillStyle = "#7ed956"
  g.beginPath()
  g.moveTo(0, 900)
  g.bezierCurveTo(700, 830, 1300, 990, 2048, 840)
  g.lineTo(2048, 1024)
  g.lineTo(0, 1024)
  g.fill()
  g.textBaseline = "middle"
  g.font = "600 44px 'Inter Tight', Arial, sans-serif"
  g.fillStyle = "#6b7a90"
  g.fillText("beyondborderscargo.com  ·  (800) 555-0148", 1180, 640)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 8
  // brand logo painted onto the truck once it loads
  const img = new Image()
  img.onload = () => {
    g.drawImage(img, 90, 70, 1180, 531)
    t.needsUpdate = true
  }
  img.src = "/images/logo.png"
  return t
}

function rearTexture() {
  const c = document.createElement("canvas")
  c.width = 512
  c.height = 512
  const g = c.getContext("2d")
  g.fillStyle = "#f3f2ee"
  g.fillRect(0, 0, 512, 512)
  g.strokeStyle = "#c9c7c0"
  g.lineWidth = 6
  g.beginPath()
  g.moveTo(256, 20)
  g.lineTo(256, 492)
  g.stroke()
  ;[120, 392].forEach((x) => {
    g.fillStyle = "#b5b3ac"
    g.fillRect(x - 6, 120, 12, 280)
  })
  // reflective tape
  for (let i = 0; i < 16; i++) {
    g.fillStyle = i % 2 ? "#ff3b30" : "#ffffff"
    g.fillRect(i * 32, 470, 32, 22)
  }
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

/* ───────── truck ───────── */
function buildTruck() {
  const truck = new THREE.Group()
  const disposables = []
  const std = (color, o = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.4, metalness: 0.05, ...o })
  const add = (geo, m, x, y, z, parent = truck) => {
    const mesh = new THREE.Mesh(geo, m)
    mesh.position.set(x, y, z)
    mesh.castShadow = true
    mesh.receiveShadow = true
    parent.add(mesh)
    return mesh
  }

  const paint = std(AMBER, { roughness: 0.28, metalness: 0.15, clearcoat: 1, clearcoatRoughness: 0.12 })
  const dark = std(0x1c1c1f, { roughness: 0.6 })
  const trim = std(0xd6d8dc, { metalness: 0.9, roughness: 0.22 })
  const glass = std(0x0f1620, { roughness: 0.03, metalness: 0.2, clearcoat: 1 })

  // chassis rails + side skirts
  add(new THREE.BoxGeometry(1.5, 0.32, 6.6), dark, 0, 0.66, -0.2)
  ;[-1, 1].forEach((s) => add(new RoundedBoxGeometry(0.06, 0.42, 2.0, 2, 0.02), std(0x2a2a2e), s * 1.02, 0.78, 0.25))

  // cargo body (rounded, branded sides)
  const sideTex = sideTexture()
  const rearTex = rearTexture()
  disposables.push(sideTex, rearTex)
  const body = std(0xfafaf8, { roughness: 0.32, clearcoat: 0.6, clearcoatRoughness: 0.3 })
  const side = std(0xffffff, { map: sideTex, roughness: 0.32, clearcoat: 0.6, clearcoatRoughness: 0.3 })
  const rear = std(0xffffff, { map: rearTex, roughness: 0.4 })
  // groups: +x, -x, +y, -y, +z, -z
  add(new RoundedBoxGeometry(2.24, 2.5, 4.6, 3, 0.07), [side, side, body, body, body, rear], 0, 2.12, -1.0)
  add(new THREE.BoxGeometry(2.28, 0.12, 4.64), trim, 0, 0.9, -1.0) // base rail

  // cab
  add(new RoundedBoxGeometry(2.14, 1.95, 1.75, 5, 0.26), paint, 0, 1.72, 2.25)
  add(new RoundedBoxGeometry(2.14, 0.85, 0.75, 4, 0.2), paint, 0, 1.12, 3.3) // nose
  // roof fairing
  const fair = add(new RoundedBoxGeometry(2.0, 0.5, 1.3, 3, 0.18), paint, 0, 2.86, 2.0)
  fair.rotation.x = 0.28
  // glass
  const ws = add(new RoundedBoxGeometry(1.86, 0.82, 0.06, 2, 0.03), glass, 0, 2.08, 3.1)
  ws.rotation.x = -0.2
  ;[-1, 1].forEach((s) => {
    add(new RoundedBoxGeometry(0.04, 0.7, 0.95, 2, 0.02), glass, s * 1.075, 2.08, 2.4)
    add(new THREE.BoxGeometry(0.02, 1.15, 0.02), dark, s * 1.075, 1.35, 1.95) // door seam
    add(new THREE.BoxGeometry(0.05, 0.05, 0.22), trim, s * 1.09, 1.6, 2.2) // handle
    const arm = add(new THREE.BoxGeometry(0.28, 0.04, 0.04), dark, s * 1.2, 2.2, 2.95)
    arm.rotation.y = s * 0.3
    add(new RoundedBoxGeometry(0.1, 0.42, 0.22, 2, 0.04), dark, s * 1.34, 2.05, 2.95) // mirror
  })
  // front: grille, bumper, lights
  add(new RoundedBoxGeometry(1.2, 0.42, 0.06, 2, 0.03), dark, 0, 1.1, 3.68)
  for (let i = 0; i < 4; i++) add(new THREE.BoxGeometry(1.05, 0.03, 0.02), trim, 0, 0.96 + i * 0.09, 3.715)
  add(new RoundedBoxGeometry(2.24, 0.34, 0.32, 3, 0.1), std(0x26262a, { roughness: 0.5 }), 0, 0.66, 3.62)
  const lamp = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff3d1, emissiveIntensity: 2.2 })
  ;[-1, 1].forEach((s) => {
    add(new RoundedBoxGeometry(0.4, 0.2, 0.05, 2, 0.04), lamp, s * 0.8, 1.18, 3.68)
    add(new THREE.BoxGeometry(0.3, 0.05, 0.03), new THREE.MeshStandardMaterial({ color: AMBER, emissive: AMBER, emissiveIntensity: 1.2 }), s * 0.8, 1.04, 3.69)
  })
  // tail lights
  const tail = new THREE.MeshStandardMaterial({ color: 0xff3b30, emissive: 0xff2414, emissiveIntensity: 1.4 })
  ;[-1, 1].forEach((s) => add(new RoundedBoxGeometry(0.26, 0.14, 0.05, 2, 0.03), tail, s * 0.92, 0.98, -3.32))

  // wheels (inset under body) + arches
  const wheels = []
  const tire = new THREE.CylinderGeometry(0.47, 0.47, 0.34, 40)
  const rim = new THREE.CylinderGeometry(0.28, 0.28, 0.36, 24)
  const cap = new THREE.CylinderGeometry(0.09, 0.09, 0.38, 12)
  const tireMat = std(0x141416, { roughness: 0.85 })
  ;[2.4, -1.75, -2.75].forEach((z) =>
    [-1, 1].forEach((s) => {
      const w = new THREE.Group()
      w.position.set(s * 0.86, 0.47, z)
      ;[tire, rim, cap].forEach((geo, i) => {
        const m = add(geo, [tireMat, trim, dark][i], 0, 0, 0, w)
        m.rotation.z = Math.PI / 2
      })
      // lug bar so spin reads
      add(new THREE.BoxGeometry(0.37, 0.05, 0.5), trim, 0, 0, 0, w)
      truck.add(w)
      wheels.push(w)
    })
  )
  ;[-1, 1].forEach((s) => {
    add(new RoundedBoxGeometry(0.1, 0.12, 2.3, 2, 0.04), dark, s * 1.08, 1.0, -2.2) // rear mudguard
    add(new RoundedBoxGeometry(0.3, 0.12, 1.1, 2, 0.05), paint, s * 0.95, 1.0, 2.4) // front arch
  })

  return { truck, wheels, disposables }
}

/* ───────── world ───────── */
function buildWorld(scene) {
  const movers = []
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.95, ...o })
  const plane = (w, h, m, x, y, z) => {
    const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m)
    p.rotation.x = -Math.PI / 2
    p.position.set(x, y, z)
    p.receiveShadow = true
    scene.add(p)
    return p
  }

  plane(300, 300, mat(0xe4eaf1), 0, 0, 0)
  plane(6.4, 300, mat(0x35363a, { roughness: 0.75 }), 0, 0.01, 0)
  ;[-1, 1].forEach((s) => {
    plane(0.14, 300, mat(0xffffff, { roughness: 0.5 }), s * 2.95, 0.02, 0)
    plane(1.4, 300, mat(0xd3dce7), s * 3.9, 0.008, 0)
  })

  // static guard rail on the camera side (low, never blocks the view)
  const rail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.18, 300), mat(0xcfd1d4, { metalness: 0.7, roughness: 0.3 }))
  rail.position.set(4.6, 0.55, 0)
  rail.castShadow = true
  scene.add(rail)

  const add = (obj, z) => {
    obj.position.z = z
    scene.add(obj)
    movers.push(obj)
  }

  // lane dashes
  const dashGeo = new THREE.PlaneGeometry(0.15, 2)
  const dashMat = mat(AMBER, { roughness: 0.4 })
  for (let z = 0; z < LOOP; z += 4.5) {
    const d = new THREE.Mesh(dashGeo, dashMat)
    d.rotation.x = -Math.PI / 2
    d.position.set(0, 0.025, 0)
    add(d, 30 - z)
  }
  // rail posts
  const postGeo = new THREE.BoxGeometry(0.1, 0.6, 0.1)
  const postMat = mat(0x9fa3a8, { metalness: 0.6, roughness: 0.4 })
  for (let z = 0; z < LOOP; z += 3) {
    const p = new THREE.Mesh(postGeo, postMat)
    p.position.set(4.6, 0.3, 0)
    p.castShadow = true
    add(p, 30 - z)
  }

  // far side: soft rounded trees, street lights, hills
  const leaf = [0xa9c995, 0x93b984, 0xbfd8a5].map((c) => mat(c, { roughness: 0.8 }))
  const trunkMat = mat(0x9a7a58)
  const sphere = new THREE.SphereGeometry(1, 24, 16)
  const trunk = new THREE.CylinderGeometry(0.1, 0.14, 1.2, 10)
  const poleMat = mat(0xdedfe0, { metalness: 0.5, roughness: 0.35 })
  for (let i = 0, z = 0; z < LOOP; i++, z += 3.2) {
    const g = new THREE.Group()
    if (i % 4 === 0) {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 4.4, 10), poleMat)
      p.position.y = 2.2
      const arm = new THREE.Mesh(new RoundedBoxGeometry(1.5, 0.08, 0.14, 2, 0.03), poleMat)
      arm.position.set(0.7, 4.35, 0)
      const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.05, 0.16), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff1cc, emissiveIntensity: 0.8 }))
      lamp.position.set(1.3, 4.29, 0)
      p.castShadow = arm.castShadow = true
      g.add(p, arm, lamp)
      g.position.x = -4.3
    } else {
      const s = 0.75 + ((i * 37) % 10) / 16
      const t = new THREE.Mesh(trunk, trunkMat)
      t.position.y = 0.6
      t.castShadow = true
      g.add(t)
      ;[
        [0, 1.6, 0, 0.8],
        [0.35, 1.35, 0.2, 0.55],
        [-0.3, 1.4, -0.15, 0.6],
      ].forEach(([x, y, zz, r], k) => {
        const c = new THREE.Mesh(sphere, leaf[(i + k) % 3])
        c.position.set(x, y, zz)
        c.scale.setScalar(r)
        c.castShadow = true
        g.add(c)
      })
      g.scale.setScalar(s)
      g.position.x = -(5.6 + ((i * 13) % 9))
    }
    add(g, 30 - z)
  }
  // rolling hills (far, foggy)
  for (let i = 0, z = 0; z < LOOP; i++, z += 15) {
    const h = new THREE.Mesh(sphere, mat(0xd8e6d4))
    h.scale.set(10, 3 + (i % 3), 8)
    h.position.set(-26 - (i % 2) * 6, -0.5, 0)
    add(h, 30 - z)
  }
  return movers
}

function createSafeRenderer() {
  if (typeof window === "undefined" || typeof document === "undefined") return null
  const attempts = [
    { alpha: false, antialias: true, powerPreference: "high-performance" },
    { alpha: false, antialias: true },
    { alpha: false, antialias: false },
  ]
  for (const opts of attempts) {
    try {
      const canvas = document.createElement("canvas")
      const gl = canvas.getContext("webgl2", opts)
      if (!gl || gl.isContextLost()) continue
      return new THREE.WebGLRenderer({ canvas, context: gl, ...opts })
    } catch {
      // try simpler WebGL2 context options before falling back to 2D
    }
  }
  return null
}

/** Mounts the 3D truck scene into el. Falls back cleanly if WebGL is unavailable. Returns cleanup. */
export function mountTruckScene(el, { cinematic = false, onTick, onFallback } = {}) {
  if (!el) return () => {}

  let tickTimer = null
  let cleanupScene = null
  let disposed = false

  const startFallback = () => {
    if (disposed) return
    onFallback?.()
    if (onTick && !tickTimer) {
      tickTimer = window.setInterval(onTick, 1500)
    }
  }

  const renderer = createSafeRenderer()
  if (!renderer) {
    startFallback()
    return () => {
      disposed = true
      if (tickTimer) window.clearInterval(tickTimer)
    }
  }

  try {
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.0
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.domElement.className = "absolute inset-0 h-full w-full"
    el.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    scene.background = new THREE.Color(BG)
    scene.fog = new THREE.Fog(BG, 26, 60)
    const pmrem = new THREE.PMREMGenerator(renderer)
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environment = envTex
    scene.environmentIntensity = 0.55

    const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 300)
    const base = new THREE.Vector3(9.5, 4.4, 13)
    camera.position.copy(base)

    scene.add(new THREE.HemisphereLight(0xffffff, 0xd9e2ee, 1.1))
    const sun = new THREE.DirectionalLight(0xfff1dc, 2.8)
    sun.position.set(-9, 15, 7)
    sun.castShadow = true
    sun.shadow.mapSize.set(2048, 2048)
    Object.assign(sun.shadow.camera, { left: -12, right: 12, top: 12, bottom: -12, near: 1, far: 50 })
    sun.shadow.radius = 6
    sun.shadow.bias = -0.0004
    sun.shadow.normalBias = 0.02
    scene.add(sun)
    const rim = new THREE.DirectionalLight(0xffe2a8, 0.8)
    rim.position.set(6, 4, -10)
    scene.add(rim)

    const movers = buildWorld(scene)
    const { truck, wheels, disposables } = buildTruck()
    scene.add(truck)

    const resize = () => {
      const { width, height } = el.getBoundingClientRect()
      if (!width || !height) return
      renderer.setSize(width, height, false)
      camera.aspect = width / height
      camera.fov = width < 640 ? 36 : 26
      camera.updateProjectionMatrix()
    }
    const ro = new ResizeObserver(resize)
    ro.observe(el)
    resize()

    const mouse = { x: 0, y: 0 }
    const onMove = (e) => {
      const r = el.getBoundingClientRect()
      if (!r.width || !r.height) return
      mouse.x = ((e.clientX - r.left) / r.width) * 2 - 1
      mouse.y = ((e.clientY - r.top) / r.height) * 2 - 1
    }
    const onLeave = () => Object.assign(mouse, { x: 0, y: 0 })
    el.addEventListener("pointermove", onMove)
    el.addEventListener("pointerleave", onLeave)

    let visible = true
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(el)

    const clock = new THREE.Clock()
    const target = new THREE.Vector3(-0.4, 1.4, 0.3)
    let raf
    let acc = 0

    cleanupScene = () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      el.removeEventListener("pointermove", onMove)
      el.removeEventListener("pointerleave", onLeave)
      renderer.domElement.removeEventListener("webglcontextlost", onContextLost)
      disposables.forEach((d) => d.dispose())
      envTex.dispose()
      pmrem.dispose()
      scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose()
        if (o.material) [].concat(o.material).forEach((m) => m.dispose())
      })
      renderer.dispose()
      renderer.domElement.remove()
      cleanupScene = null
    }

    const onContextLost = (e) => {
      e.preventDefault()
      cleanupScene?.()
      startFallback()
    }
    renderer.domElement.addEventListener("webglcontextlost", onContextLost, false)

    const loop = () => {
      raf = requestAnimationFrame(loop)
      const dt = Math.min(clock.getDelta(), 0.05)
      if (!visible) return
      const t = clock.elapsedTime
      const step = SPEED * dt

      for (const m of movers) {
        m.position.z -= step
        if (m.position.z < 30 - LOOP) m.position.z += LOOP
      }
      for (const w of wheels) w.rotation.x += step / 0.47
      truck.position.y = Math.sin(t * 11) * 0.012 + Math.sin(t * 2.3) * 0.01
      truck.rotation.z = Math.sin(t * 1.4) * 0.005
      truck.rotation.y = Math.sin(t * 0.45) * 0.015
      truck.position.x = Math.sin(t * 0.45) * 0.2

      if (cinematic) {
        // slow dolly from a low front three-quarter view round towards the side
        const k = Math.min(t / 6, 1)
        const e = 1 - Math.pow(1 - k, 3)
        const a = 0.3 + e * 0.75 + Math.sin(t * 0.3) * 0.03
        const r = 11.5 + e * 3
        camera.position.set(Math.sin(a) * r, 1.6 + e * 2.6, Math.cos(a) * r)
      } else {
        camera.position.x += (base.x + mouse.x * 2.6 - camera.position.x) * 0.035
        camera.position.y += (base.y - mouse.y * 1.4 - camera.position.y) * 0.035
        camera.position.z = base.z + Math.sin(t * 0.25) * 0.4
      }
      camera.lookAt(target)
      renderer.render(scene, camera)

      acc += dt
      if (acc > 1.5) {
        acc = 0
        onTick?.()
      }
    }
    loop()
  } catch {
    cleanupScene?.()
    renderer.dispose()
    renderer.domElement?.remove()
    startFallback()
  }

  return () => {
    disposed = true
    if (tickTimer) window.clearInterval(tickTimer)
    cleanupScene?.()
  }
}

export default function TruckScene() {
  const wrap = useRef(null)
  const [progress, setProgress] = useState(64)
  const [fallback, setFallback] = useState(false)

  useEffect(
    () =>
      mountTruckScene(wrap.current, {
        onTick: () => setProgress((p) => (p >= 96 ? 64 : p + 1)),
        onFallback: () => setFallback(true),
      }),
    []
  )

  return (
    <div ref={wrap} className="relative h-[460px] overflow-hidden rounded-[12px] bg-cream shadow-[0_50px_120px_-50px_rgba(11,11,12,.4)] ring-1 ring-ink/5 md:h-[600px]">
      {fallback && <TruckFallbackScene />}
      {/* soft vignette for depth */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(120%_80%_at_50%_40%,transparent_55%,rgba(244,242,236,.85))]" />

      <motion.div initial={{ opacity: 0, y: -10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4, ease }} className="absolute top-5 left-5 z-10 flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold shadow-lg ring-1 ring-ink/5 backdrop-blur">
        <span className="pulse-dot relative size-2 rounded-full bg-emerald-500 text-emerald-500" />
        On the way · BB-48213
      </motion.div>
      <div className="absolute top-5 right-5 z-10 hidden gap-2 sm:flex">
        {[
          [Gauge, "62 mph"],
          [Thermometer, "38°F"],
        ].map(([Icon, v]) => (
          <span key={v} className="flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-2 text-xs font-semibold shadow-lg ring-1 ring-ink/5 backdrop-blur">
            <Icon className="size-3.5 text-brand" /> {v}
          </span>
        ))}
      </div>

      {/* compact route card */}
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.6, duration: 0.8, ease }} className="absolute inset-x-4 bottom-4 z-10 rounded-[12px] bg-white/92 p-4 shadow-xl ring-1 ring-ink/5 backdrop-blur md:right-auto md:bottom-5 md:left-5 md:w-[330px]">
        <div className="flex items-center justify-between text-sm">
          <div>
            <div className="font-semibold">Dallas, TX</div>
            <div className="text-[11px] text-ink/50">Picked up 7:40 AM</div>
          </div>
          <div className="text-right">
            <div className="font-semibold">Denver, CO</div>
            <div className="text-[11px] text-ink/50">ETA 1:00–3:00 PM</div>
          </div>
        </div>
        <div className="relative mt-3.5 h-1.5 rounded-full bg-ink/10">
          <motion.div animate={{ width: `${progress}%` }} transition={{ duration: 1.2, ease }} className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-brand to-lime" />
          <motion.div animate={{ left: `${progress}%` }} transition={{ duration: 1.2, ease }} className="absolute top-1/2 grid size-6 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-lime text-ink shadow-md">
            <Truck className="size-3" />
          </motion.div>
          <MapPin className="absolute top-1/2 -right-1.5 size-4 -translate-y-1/2 text-ink" />
        </div>
        <div className="mt-3 flex justify-between text-[11px] font-medium text-ink/60">
          <span>{progress}% of route</span>
          <span>{Math.round(782 * (1 - progress / 100))} mi to go</span>
        </div>
      </motion.div>
    </div>
  )
}
