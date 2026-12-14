"use client"

import Image from "next/image"
import Link from "next/link"
import { Carousel, CarouselContent, CarouselItem, CarouselPagination, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import type { HomeSlider } from "@/types/slider"

export default function LandingBanners({ slider }: { slider: HomeSlider | null }) {
  const slides = slider?.items.filter((slide) => slide.is_active && slide.image).slice(0, 3) ?? []
  if (!slider?.is_active || !slides.length) return null
  return (
    <section className="homepage-banners" dir="rtl" aria-label="بنرهای صفحه اصلی">
      <Carousel opts={{ align: "start", direction: "rtl" }} aria-label="بنرهای صفحه اصلی">
        <CarouselContent>
          {slides.map((slide, index) => (
            <CarouselItem key={slide.id}>
              <article className="homepage-banner" aria-label={slide.title}>
                <div className="homepage-container homepage-banner-grid">
                  <div className="homepage-banner-copy">
                    <h2>{slide.title}</h2>
                    {slide.description && <p>{slide.description}</p>}
                    <div className="homepage-hero-actions">
                      {slide.primary_button_text && slide.primary_button_url && <Link className="homepage-action" href={slide.primary_button_url}>{slide.primary_button_text} ←</Link>}
                      {slide.secondary_button_text && slide.secondary_button_url && <Link className="homepage-text-link" href={slide.secondary_button_url}>{slide.secondary_button_text} ←</Link>}
                    </div>
                  </div>
                  <div className="homepage-banner-image">
                    <Image src={slide.image} alt={slide.title} fill priority={index === 0} sizes="(max-width: 767px) 100vw, 50vw" className="object-contain" />
                  </div>
                </div>
              </article>
            </CarouselItem>
          ))}
        </CarouselContent>
        {slides.length > 1 && <div className="homepage-banner-controls">
          <CarouselPrevious className="static size-11 translate-y-0" aria-label="بنر قبلی" />
          <CarouselPagination className="mt-0" />
          <CarouselNext className="static size-11 translate-y-0" aria-label="بنر بعدی" />
        </div>}
      </Carousel>
    </section>
  )
}
