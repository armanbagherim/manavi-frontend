"use client"

import Link from "next/link"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselPagination,
} from "@/components/ui/carousel"
import type { MarketplaceProduct } from "@/types/marketplace"
import MarketplaceCard from "./MarketplaceCard"
import routes from '@/constants/routes'
import { ChevronLeft } from "lucide-react"

type LandingMarketPlaceProps = {
  products: MarketplaceProduct[]
  title?: string
  ctaText?: string
  className?: string
}

export default function LandingMarketPlace({
  products,
  title = "نشریات و تالیفات",
  ctaText = "مشاهده همه",
  className,
}: LandingMarketPlaceProps) {
  if (!products?.length) return null

  return (
    <section
      className={cn("container flex flex-col gap-6", className)}
      dir="rtl"
      data-aos="fade-up"
    >
      <div className="rounded-3xl border border-neutral-200/70 bg-white p-3 sm:p-4">
        <div className="flex items-center justify-between gap-3 px-1 pb-4">
          <h2 className="min-w-0 text-lg font-bold text-neutral-900 sm:text-xl md:text-xl">
            {title}
          </h2>

          <Button asChild variant="black" className="h-8 shrink-0 rounded-xl px-3 text-xs sm:h-9 sm:px-3.5 sm:text-sm">
            <Link href={routes.marketplace?.list || "/marketplace"}>
              {ctaText}
              <ChevronLeft className="size-4" />
            </Link>
          </Button>
        </div>

        <Carousel opts={{ align: "start" }}>
          <CarouselContent className="-mr-2">
            {products.map((product) => (
              <CarouselItem key={product.id} className="basis-full pr-2 sm:basis-1/2 lg:basis-1/4">
              <MarketplaceCard product={product} ctaText="مشاهده محصول" />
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
}
