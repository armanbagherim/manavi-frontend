"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Carousel, CarouselContent, CarouselItem, CarouselPagination, type CarouselApi } from "@/components/ui/carousel"
import type { HomeSlider } from "@/types/slider"

export default function LandingBanners({ slider }: { slider: HomeSlider | null }) {
  const [api, setApi] = useState<CarouselApi>()
  const slides = slider?.items.filter((slide) => slide.is_active && slide.image).slice(0, 3) ?? []

  useEffect(() => {
    if (!api || !slider?.auto_play || slides.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const interval = window.setInterval(() => api.scrollNext(), Math.min(600000, Math.max(slider.auto_play_interval, 1000)))
    return () => window.clearInterval(interval)
  }, [api, slider?.auto_play, slider?.auto_play_interval, slides.length])

  if (!slider?.is_active || !slides.length) return null
  return (
    <section className="homepage-banners" dir="rtl" aria-label="بنرهای صفحه اصلی">
      <Carousel
        opts={{ align: "start", direction: "rtl", loop: true }}
        setApi={setApi}
        aria-label="بنرهای صفحه اصلی"
        onMouseMove={(event) => {
          const bounds = event.currentTarget.getBoundingClientRect()
          event.currentTarget.style.setProperty("--pointer-x", `${((event.clientX - bounds.left) / bounds.width - 0.5) * 12}px`)
          event.currentTarget.style.setProperty("--pointer-y", `${((event.clientY - bounds.top) / bounds.height - 0.5) * 12}px`)
        }}
        onMouseLeave={(event) => {
          event.currentTarget.style.setProperty("--pointer-x", "0px")
          event.currentTarget.style.setProperty("--pointer-y", "0px")
        }}
      >
        <CarouselContent className="homepage-banner-track">
          {slides.map((slide, index) => {
            const isLeadSlide = index === 0 && slide.id === 2 && slide.title.trim() === "هم‌مسیر شویم، تا جهانی زیباتر بسازیم"
            const title = isLeadSlide ? "هم‌مسیر شویم، تا جهانی زیباتر بسازیم" : slide.title
            const description = isLeadSlide
              ? "گاهی یک دیدار، یک گفت‌وگو، یک تجربه مشترک، آغاز فصلی بزرگ در زندگی است.\nبیش از پنج سال است که هر صبح و عصر، بی‌وقفه، با برنامه‌های آنلاین و رایگان در کنار شماییم؛ تا در هم‌افزایی با یکدیگر، مسیر آگاهی، رشد و شکوفایی را تجربه کنیم."
              : slide.description

            return (
              <CarouselItem key={slide.id} className="homepage-banner-slide">
                <article className="homepage-banner" aria-label={title}>
                  <div
                    className="homepage-banner-grid"
                    style={{ backgroundImage: `url("${slide.image}")` }}
                  >
                    <div
                      className="homepage-banner-image"
                      style={{ backgroundImage: `url("${slide.image}")` }}
                      aria-hidden="true"
                    />
                    <div className="homepage-banner-copy">
                      <h2>{title}</h2>
                      <p className="whitespace-pre-line">{description || "\u00a0"}</p>
                      <div className="homepage-hero-actions">
                        {isLeadSlide ? (
                          <Link className="homepage-action" href="/courses">همه دوره‌ها ←</Link>
                        ) : slide.primary_button_text && slide.primary_button_url ? (
                          <Link className="homepage-action" href={slide.primary_button_url}>{slide.primary_button_text} ←</Link>
                        ) : null}
                        {!isLeadSlide && slide.secondary_button_text && slide.secondary_button_url && (
                          <Link className="homepage-text-link" href={slide.secondary_button_url}>{slide.secondary_button_text} ←</Link>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              </CarouselItem>
            )
          })}
        </CarouselContent>
        {slides.length > 1 && <div className="homepage-banner-controls">
          <CarouselPagination className="mt-0" />
        </div>}
      </Carousel>
    </section>
  )
}
