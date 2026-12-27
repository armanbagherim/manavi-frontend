"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel"
import type { Banner } from "@/types/banner"
import OurGoalCard from "./OurGoalCard"
import { ChevronLeft, ChevronRight } from "lucide-react"

type OurGoalsProps = {
  goals: Banner[]
  fallbackImage?: string | null
  className?: string
}

export default function OurGoals({ goals, className, fallbackImage }: OurGoalsProps) {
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

  if (!goals?.length) return null

  return (
    <section
      className={cn("container", className)}
      dir="rtl"
      data-aos="fade-up"
    >
      <div className="rounded-3xl border border-neutral-200/70 bg-white p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3 px-1 pb-4">
          <h2 className="min-w-0 text-lg font-bold text-neutral-900 sm:text-xl">
            اهداف معنوی ما
          </h2>

          {goals.length > 1 && <div className="flex shrink-0 items-center gap-2">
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
          </div>}
        </div>

        {goals.length === 1 ? <OurGoalCard goal={goals[0]} fallbackImage={fallbackImage} preferFallbackImage /> : <Carousel opts={{ align: "start" }} setApi={setApi} className="w-full">
          <CarouselContent>
            {goals.map((goal, index) => (
              <CarouselItem
                key={goal.id}
                className="basis-[94%] lg:basis-[86%]"
              >
                <OurGoalCard goal={goal} fallbackImage={fallbackImage} preferFallbackImage={index === 0} />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>}
      </div>
    </section>
  )
}


