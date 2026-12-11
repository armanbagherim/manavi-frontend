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
import Image from "next/image"
import Link from "next/link"
import contact from "@/constants/contact"

type LandingDiscussionProps = {
  banners: Banner[]
  title?: string
  className?: string
}

export default function LandingWeAreWithYou({
  banners,
  title = "در کنار شما هستیم..",
  className,
}: LandingDiscussionProps) {
  const hasBanners = Array.isArray(banners) && banners.length > 0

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

      {/* 2-column responsive grid: Right carousel, Left social grid */}
      <div className={cn("grid gap-5", hasBanners ? "grid-cols-1 md:grid-cols-12" : "grid-cols-1 w-[75%] mx-auto")}
      >
        {hasBanners && (
          <div className="md:col-span-6 order-1">
            <Carousel opts={{ align: "start", loop: true }} className="w-full">
              <CarouselContent>
                {banners.map((banner) => (
                  <CarouselItem key={banner.id}>
                    <BannerCard banner={banner} />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPagination />
            </Carousel>
          </div>
        )}

        {/* Social banners grid: full width when no banners */}
        <div className={cn(hasBanners ? "md:col-span-6 order-2" : "col-span-1 order-1")}
        >
          <div className="grid grid-cols-2 gap-4">
            <Link target="_blank" href={contact.instagram} className="block">
              <div className="rounded-2xl overflow-hidden bg-neutral-100 transition-transform duration-300 ease-out hover:-translate-y-1 hover:shadow-lg">
                <Image
                  src="/assets/social-banners/instagram.svg"
                  alt="instagram"
                  width={800}
                  height={600}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </Link>
            <Link target="_blank" href={contact.telegram} className="block">
              <div className="rounded-2xl overflow-hidden bg-neutral-100 transition-transform duration-300 ease-out hover:-translate-y-1 hover:shadow-lg">
                <Image
                  src="/assets/social-banners/telegram.svg"
                  alt="telegram"
                  width={800}
                  height={600}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </Link>
            <Link target="_blank" href={contact.eitaa} className="block">
              <div className="rounded-2xl overflow-hidden bg-neutral-100 transition-transform duration-300 ease-out hover:-translate-y-1 hover:shadow-lg">
                <Image
                  src="/assets/social-banners/eitaa.svg"
                  alt="eitaa"
                  width={800}
                  height={600}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </Link>
            <Link target="_blank" href={contact.soroosh} className="block">
              <div className="rounded-2xl overflow-hidden bg-neutral-100 transition-transform duration-300 ease-out hover:-translate-y-1 hover:shadow-lg">
                <Image
                  src="/assets/social-banners/soroosh.svg"
                  alt="soroosh"
                  width={800}
                  height={600}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}


