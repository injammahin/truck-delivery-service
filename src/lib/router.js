import { useEffect, useState } from "react"

/** Tiny hash router: #/path?query — works on any static host with no server config. */
function parse() {
  const raw = window.location.hash.replace(/^#/, "") || "/"
  const [path, q = ""] = raw.split("?")
  return { path: path || "/", query: Object.fromEntries(new URLSearchParams(q)) }
}

export function useRoute() {
  const [route, setRoute] = useState(parse)
  useEffect(() => {
    const on = () => setRoute(parse())
    window.addEventListener("hashchange", on)
    return () => window.removeEventListener("hashchange", on)
  }, [])
  return route
}

export function navigate(to) {
  if (window.location.hash === `#${to}`) {
    if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1 })
    else window.scrollTo({ top: 0, behavior: "smooth" })
    return
  }
  window.location.hash = to
}

export const currentPath = () => parse().path
