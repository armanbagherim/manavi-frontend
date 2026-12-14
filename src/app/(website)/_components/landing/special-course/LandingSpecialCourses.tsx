"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel"
import type { Course } from "@/types/course"
import SpecialCourseCard from "./SpecialCourseCard"
import routes from "@/constants/routes"
import { ChevronLeft, ChevronRight } from "lucide-react"

type LandingSpecialCourseProps = {
  courses: Course[]
  title?: string
  description?: string
  ctaText?: string
  className?: string
}

export default function LandingSpecialCourse({
  courses,
  title = "دوره‌های آموزشی کاربردی",
  description = "مسیرهای آموزشی کاربردی برای تقویت مهارت و دانش",
  ctaText = "مشاهده همه",
  className,
}: LandingSpecialCourseProps) {
  const [api, setApi] = useState<CarouselApi | null>(null)
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(false)

  useEffect(() => {
    if (!api) return
    const update = () => {
      setCanScrollPrev(api.canScrollPrev())
      setCanScrollNext(api.canScrollNext())
    }
    update()
    api.on("select", update)
    api.on("reInit", update)
    return () => {
      api.off("select", update)
      api.off("reInit", update)
    }
  }, [api])

  if (!courses?.length) return null

  const categorySlug = courses[0]?.category?.slug
  const ctaHref = categorySlug
    ? routes.course.categoryDetail.replace("{slug}", categorySlug)
    : routes.course.list

  return (
    <section
      className={cn("container flex flex-col gap-5", className)}
      dir="rtl"
      data-aos="fade-up"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h2 className="text-xl font-bold text-neutral-900 sm:text-2xl">
            {title}
          </h2>
          {description ? (
            <p className="mt-1 text-sm text-neutral-500">{description}</p>
          ) : null}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="size-9 rounded-full border border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-50"
            onClick={() => api?.scrollPrev()}
            disabled={!canScrollPrev}
            aria-label="قبلی"
          >
            <ChevronRight className="size-4" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="size-9 rounded-full border border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-50"
            onClick={() => api?.scrollNext()}
            disabled={!canScrollNext}
            aria-label="بعدی"
          >
            <ChevronLeft className="size-4" />
          </Button>
          <Button asChild variant="black" className="h-9 rounded-xl px-3.5 text-sm">
            <Link href={ctaHref}>
              {ctaText}
              <ChevronLeft className="size-4" />
            </Link>
          </Button>
        </div>
      </div>

      <Carousel opts={{ align: "start" }} setApi={setApi} className="w-full">
        <CarouselContent>
          {courses.map((course) => (
            <CarouselItem
              key={course.id}
              className="basis-[82%] sm:basis-[56%] lg:basis-[45%] xl:basis-[43%]"
            >
              <SpecialCourseCard course={course} />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </section>
  )
}


