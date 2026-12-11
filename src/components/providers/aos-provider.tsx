"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"
import AOS from "aos"

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return true
  return window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false
}

export default function AOSProvider() {
  const pathname = usePathname()

  useEffect(() => {
    if (prefersReducedMotion()) return

    AOS.init({
      duration: 700,
      easing: "ease-out-cubic",
      once: true,
      offset: 80,
    })
  }, [])

  useEffect(() => {
    if (prefersReducedMotion()) return
    AOS.refresh()
  }, [pathname])

  return null
}


