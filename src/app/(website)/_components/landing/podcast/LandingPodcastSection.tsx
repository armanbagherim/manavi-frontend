import { Button } from '@/components/ui/button'
import { ChevronLeft } from 'lucide-react'
import Image from "next/image"
import routes from '@/constants/routes'
import { Course } from '@/types/course'
import Link from 'next/link'
import PodcastCard from './PodcastCard'

interface LandingPodcastSectionProps {
  podcasts: Course[]
}

export default async function LandingPodcastSection({ podcasts }: LandingPodcastSectionProps) {

  if (podcasts.length === 0) {
    return null
  }

  return (
    <section className="container flex flex-col items-center gap-6" data-aos="fade-up">
      <div
        className="relative w-full rounded-[60px] md:rounded-3xl bg-[linear-gradient(180deg,#F7C542_0%,#EEB425_100%)] px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 lg:pt-20 pb-8 sm:pb-10 lg:pb-12"
      >

        <Image
          src="/assets/landing/podcast-addon.svg"
          alt="Podcast"
          width={160}
          height={160}
          loading="lazy"
          className="absolute left-3 top-3 z-[1] -scale-x-100 animate-float-soft"
        />
        <Image
          src="/assets/landing/podcast-addon.svg"
          alt="Podcast"
          width={160}
          height={160}
          loading="lazy"
          className="absolute right-3 top-3 z-[1] animate-float-soft-slower"
        />

        <h2 className="absolute -top-7 left-1/2 -translate-x-1/2 bg-[#FAFAFA] px-3 sm:px-5 py-1.5 sm:py-2 rounded-[32px] text-lg sm:text-xl lg:text-2xl font-extrabold text-neutral-900 text-center z-[1]">
          مائده های آسمانی
        </h2>

        <div className="grid w-full grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-4 sm:gap-6 items-stretch">
          {podcasts.slice(0, 6).map((course) => (
            <PodcastCard key={course.id} course={course} />
          ))}
        </div>
      </div>

      <div>
        <Button asChild className="rounded-lg h-9 min-w-[140px] px-3 py-1.5 text-sm sm:h-10 sm:min-w-[161px] sm:px-4 sm:py-2 sm:text-base bg-[linear-gradient(94deg,#F8C652_-12.59%,#EFB124_98.26%)] text-white">
          <Link href={routes.course.categoryDetail.replace("{slug}", podcasts[0].category.slug)}>
            <span>مشاهده همه</span>
            <ChevronLeft className="ms-1" />
          </Link>
        </Button>
      </div>
    </section>
  )
}