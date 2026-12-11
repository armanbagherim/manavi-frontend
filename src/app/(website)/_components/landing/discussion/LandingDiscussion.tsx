"use client"

import Link from "next/link"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import DiscussionCard from "./DiscussionCard"
import { routes } from "@/constants/routes"
import { ChevronLeft } from "lucide-react"
import type { Course } from "@/types/course"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselPagination,
} from "@/components/ui/carousel"

type LandingDiscussionProps = {
  discussions: Course[]
  title?: string
  ctaText?: string
  className?: string
}

export default function LandingDiscussion({
  discussions,
  title = "گفت و گوهای آنلاین",
  ctaText = "مشاهده همه",
  className,
}: LandingDiscussionProps) {

  return (
    discussions.length > 0 && (
      <section
        className={cn("container flex flex-col gap-6", className)}
        dir="rtl"
        data-aos="fade-up"
      >
        {/* Slider box */}
        <div className="rounded-3xl border border-neutral-200/70 bg-white p-3 sm:p-4">
          <div className="flex items-center justify-between gap-3 px-1 pb-4">
            <h2 className="min-w-0 text-lg font-bold text-neutral-900 sm:text-xl md:text-xl">
              {title}
            </h2>

            <Button asChild variant="black" className="h-8 shrink-0 rounded-xl px-3 text-xs sm:h-9 sm:px-3.5 sm:text-sm">
              <Link href={routes.course.categoryDetail.replace("{slug}", discussions[0].category.slug)}>
                {ctaText}
                <ChevronLeft className="size-4" />
              </Link>
            </Button>
          </div>

          <Carousel opts={{ align: "start" }}>
            <CarouselContent className="-mr-2">
              {discussions.map((discussion) => (
                <CarouselItem key={discussion.id} className="basis-full pr-2 sm:basis-1/2 lg:basis-1/4">
                  <DiscussionCard discussion={discussion} />
                </CarouselItem>
              ))}
            </CarouselContent>

            <div className="hidden lg:block">
              <CarouselPrevious />
              <CarouselNext />
            </div>

            <CarouselPagination />
          </Carousel>
        </div>
      </section>
    )
  )
}


