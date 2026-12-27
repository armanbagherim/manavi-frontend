"use client"

import Link from "next/link"
import Image from "next/image"
import type { Course } from "@/types/course"
import { Carousel, CarouselContent, CarouselItem, CarouselPagination } from "@/components/ui/carousel"
import { SectionHeader } from "../intro/SectionHeader"

export default function LandingSessions({ discussions, title }: { discussions: Course[]; title?: string }) {
  if (!discussions.length) return null
  return (
    <section className="container" dir="rtl" aria-label="گفت‌وگوهای روزانه">
      <SectionHeader title={title ?? "گفتگوهای روزانه آنلاین"} description="کارگاه‌های شکرگزاری، گفت‌وگوهای صبح و عصر و مدرسه معنوی؛ همه در یک‌جا." href="/sessions" ctaLabel="ورود به بخش گفتگوها" />
      <Carousel opts={{ align: "start", direction: "rtl" }} aria-label="گفت‌وگوهای روزانه">
        <CarouselContent>
          {discussions.map((discussion) => (
            <CarouselItem key={discussion.id} className="basis-full sm:basis-1/2 lg:basis-1/3">
              <article className="homepage-discussion-card">
                {discussion.image && <div className="homepage-discussion-image"><Image src={discussion.image} alt={discussion.title} fill sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw" className="object-contain" /></div>}
                <h3>{discussion.title}</h3>
                {discussion.sub_title && <p>{discussion.sub_title}</p>}
                <Link href={`/courses/${discussion.id}/${discussion.slug}`} className="homepage-action">مشاهده دوره ←</Link>
              </article>
            </CarouselItem>
          ))}
        </CarouselContent>
        {discussions.length > 1 && <div className="homepage-banner-controls mt-4">
          <CarouselPagination className="mt-0" />
        </div>}
      </Carousel>
    </section>
  )
}
