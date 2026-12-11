"use client"

import Image from "next/image"
import { useEffect, useRef } from "react"
import { animate } from "animejs"

export default function PageHero({ hero_image, hero_image_mobile }: { hero_image?: string | null, hero_image_mobile?: string | null }) {
  const desktopRef = useRef<HTMLDivElement | null>(null)
  const mobileRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!hero_image || !hero_image_mobile) return

    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false
    if (reduceMotion) return

    const isDesktop = window.matchMedia?.("(min-width: 640px)")?.matches ?? true
    const el = isDesktop ? desktopRef.current : mobileRef.current
    if (!el) return

    animate(el, {
      translateY: [10, 0],
      scale: [1.02, 1],
      duration: 900,
      easing: "easeOutCubic",
    })
  }, [hero_image, hero_image_mobile])

  if (!hero_image || !hero_image_mobile) return null

  return (
    <>
      <div ref={desktopRef} className="hidden sm:block w-full will-change-transform">
        <Image
          src={hero_image}
          alt="page-hero"
          width={1440}
          height={600}
          priority
          className="w-full rounded-b-[2rem] mt-[-70px]"
        />
      </div>

      <div ref={mobileRef} className="block sm:hidden w-full will-change-transform">
        <Image
          src={hero_image_mobile}
          alt="page-hero-mobile"
          width={768}
          height={600}
          priority
          className="w-full rounded-b-[2rem] mt-[-70px]"
        />
      </div>
    </>
  )
}
