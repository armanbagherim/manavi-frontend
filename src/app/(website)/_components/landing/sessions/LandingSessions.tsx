"use client"

import Link from "next/link"
import Image from "next/image"
import type { Course } from "@/types/course"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, CarouselPagination } from "@/components/ui/carousel"
import { SectionHeader } from "../intro/SectionHeader"

export default function LandingSessions({ discussions }: { discussions: Course[] }) {
  if (!discussions.length) return null
  return (
    <section className="container" dir="rtl" aria-label="گفت‌وگوهای روزانه">
      <SectionHeader title="گفت‌وگوهای روزانه" description="گفت‌وگوها و کارگاه‌های شکرگزاری؛ همراه با آرشیو فایل‌های صوتی." href={`/courses/categories/${discussions[0].category.slug}`} ctaLabel="همه گفت‌وگوها" />
      <Carousel opts={{ align: "start", direction: "rtl" }} aria-label="گفت‌وگوهای روزانه">
        <CarouselContent>
          {discussions.map((discussion) => (
            <CarouselItem key={discussion.id} className="basis-full sm:basis-1/2 lg:basis-1/3">
              <article className="homepage-discussion-card">
                {discussion.image && <div className="homepage-discussion-image"><Image src={discussion.image} alt={discussion.title} fill sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw" className="object-contain" /></div>}
                <h3>{discussion.title}</h3>
                {discussion.sub_title && <p>{discussion.sub_title}</p>}
                <Link href={`/courses/${discussion.id}/${discussion.slug}`} className="homepage-action">مشاهده گفت‌وگو و آرشیو ←</Link>
              </article>
            </CarouselItem>
          ))}
        </CarouselContent>
        {discussions.length > 1 && <div className="homepage-banner-controls mt-4">
          <CarouselPrevious className="static size-11 translate-y-0 [&>svg]:rotate-180" aria-label="گفت‌وگوی قبلی" />
          <CarouselPagination className="mt-0" />
          <CarouselNext className="static size-11 translate-y-0 [&>svg]:rotate-180" aria-label="گفت‌وگوی بعدی" />
        </div>}
      </Carousel>
    </section>
  )
}
