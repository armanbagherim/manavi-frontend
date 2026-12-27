"use client"

import Link from "next/link"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPagination,
} from "@/components/ui/carousel"
import type { Course } from "@/types/course"
import SpecialCourseCard from "./SpecialCourseCard"
import routes from "@/constants/routes"
import { ChevronLeft } from "lucide-react"

type LandingSpecialCourseProps = {
  courses: Course[]
  title?: string
  description?: string
  ctaText?: string
  className?: string
  ctaHref?: string
}

export default function LandingSpecialCourse({
  courses,
  title = "دوره‌های آموزشی کاربردی",
  description = "مسیرهای آموزشی کاربردی برای تقویت مهارت و دانش",
  ctaText = "مشاهده همه",
  className,
  ctaHref,
}: LandingSpecialCourseProps) {
  if (!courses?.length) return null

  const categorySlug = courses[0]?.category?.slug
  const resolvedCtaHref = ctaHref ?? (categorySlug
    ? routes.course.categoryDetail.replace("{slug}", categorySlug)
    : routes.course.list)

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
          <Button asChild variant="black" className="h-9 rounded-xl px-3.5 text-sm">
            <Link href={resolvedCtaHref}>
              {ctaText}
              <ChevronLeft className="size-4" />
            </Link>
          </Button>
        </div>
      </div>

      <Carousel opts={{ align: "start" }} className="w-full">
        <CarouselContent>
          {courses.map((course) => (
            <CarouselItem
              key={course.id}
              className="basis-full sm:basis-1/2"
            >
              <SpecialCourseCard course={course} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPagination />
      </Carousel>
    </section>
  )
}


