"use client"

import { cn } from "@/lib/utils"
import type { Banner } from "@/types/banner"
import BannerCard from "@/components/shared/banner-card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselPagination,
} from "@/components/ui/carousel"

type LandingSeminarsProps = {
  seminars: Banner[]
  seminar_banners: Banner[]
  title?: string
  className?: string
}

export default function LandingSeminars({
  seminars,
  seminar_banners,
  title = "همایش ها و سمینار ها",
  className,
}: LandingSeminarsProps) {
  const hasSeminars = Array.isArray(seminars) && seminars.length > 0
  const hasSeminarBanners =
    Array.isArray(seminar_banners) && seminar_banners.length > 0

  if (!hasSeminars && !hasSeminarBanners) return null

  return (
    <section
      className={cn("container flex flex-col gap-6", className)}
      dir="rtl"
      data-aos="fade-up"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-neutral-900">
          {title}
        </h2>
      </div>

      {/* Responsive grid: Right carousel (seminar_banners), Left grid (seminars) */}
      <div
        className={cn(
          "grid gap-5",
          hasSeminarBanners && hasSeminars
            ? "grid-cols-1 md:grid-cols-12"
            : "grid-cols-1 w-[75%] mx-auto"
        )}
      >
        {hasSeminarBanners && (
          <div className={cn("order-1", hasSeminars ? "md:col-span-6" : "col-span-1")}>
            <Carousel opts={{ align: "start", loop: true }} className="w-full">
              <CarouselContent>
                {seminar_banners.map((banner) => (
                  <CarouselItem key={banner.id}>
                    <BannerCard banner={banner} />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPagination />
            </Carousel>
          </div>
        )}

        {hasSeminars && (
          <div className={cn(hasSeminarBanners ? "md:col-span-6 order-2" : "col-span-1 order-1")}>
            {/* 2x2 grid for up to 4 seminar items; mobile-friendly */}
            <div className="grid grid-cols-2 gap-4">
              {seminars.slice(0, 4).map((banner) => (
                <BannerCard key={banner.id} banner={banner} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}


