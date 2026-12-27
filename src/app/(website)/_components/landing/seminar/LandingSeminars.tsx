"use client"

import { cn } from "@/lib/utils"
import type { Banner } from "@/types/banner"
import type { Course } from "@/types/course"
import CourseCard from "@/app/(website)/courses/_components/course-card"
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
  featuredCourses?: Course[]
}

export default function LandingSeminars({
  seminars,
  seminar_banners,
  title = "همایش‌ها و سمینارها",
  className,
  featuredCourses = [],
}: LandingSeminarsProps) {
  const hasSeminars = Array.isArray(seminars) && seminars.length > 0
  const hasSeminarBanners =
    Array.isArray(seminar_banners) && seminar_banners.length > 0

  if (!hasSeminars && !hasSeminarBanners && !featuredCourses.length) return null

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
      {(hasSeminars || hasSeminarBanners) && <div
        className={cn(
          "grid gap-5",
          hasSeminarBanners && hasSeminars
            ? "grid-cols-1 md:grid-cols-12"
            : "grid-cols-1 w-full max-w-4xl mx-auto"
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
      </div>}
      {featuredCourses.length > 0 && (
        <div className="mt-2 border-t border-neutral-200 pt-5">
          <h3 className="mb-4 text-base font-bold text-neutral-800">دوره‌های مرتبط با شکرگزاری و ایمان</h3>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredCourses.map((course) => <CourseCard key={course.id} course={course} badgeText="دوره ویژه · رایگان" />)}
          </div>
        </div>
      )}
    </section>
  )
}


