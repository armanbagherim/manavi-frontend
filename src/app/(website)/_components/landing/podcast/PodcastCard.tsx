import Link from "next/link"
import Image from "next/image"
import { cn } from "@/lib/utils"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, Clock3 } from "lucide-react"
import { Course } from "@/types/course"

type PodcastCardProps = {
  course: Course
  className?: string
  ctaText?: string
}

export default function PodcastCard({
  course,
  className,
  ctaText = "همین حالا گوش بده",
}: PodcastCardProps) {
  return (
    <Link href={`/courses/${course.id}`} className={cn("block z-10", className)}>
      <Card className="rounded-[12px] border p-4">
        <div className="flex flex-row-reverse h-full items-center gap-3 sm:gap-4">
          {/* Left: Content */}
          <div className='flex flex-col justify-between gap-3 flex-1'>

            <div className="flex flex-col items-start gap-1 sm:gap-2">
              <h3 className="text-sm font-extrabold text-neutral-900 line-clamp-1">
                {course.title}
              </h3>
              {course.category ? (
                <div className="text-xs text-neutral-600 line-clamp-1">{course.category.title}</div>
              ) : null}
            </div>

            <div className='text-xs flex justify-between items-center gap-2'>
              <div className="inline-flex w-fit items-center gap-1.5 sm:gap-2 rounded-lg bg-neutral-100 p-2 text-neutral-700 self-start">
                <Clock3 className="size-4" />
                <span className="text-xs font-medium">{course.total_time}</span>
              </div>

              <Button variant="ghost" style={{ paddingInline: 0 }} className="h-auto p-0 text-emerald-600 hover:text-emerald-700 hover:bg-transparent text-xs sm:text-sm">
                {ctaText || "همین حالا گوش بده"}
                <ChevronLeft />
              </Button>
            </div>

          </div>

          {/* Right: Cover */}
          <div className="shrink-0 -mr-[5%] sm:-mr-[6%] md:-mr-[4%] lg:-mr-[8%] xl:-mr-[6%] 2xl:-mr-[8%]">
            <Image
              src={course.image || ""}
              alt={course.title}
              width={200}
              height={112}
              loading="lazy"
              className="object-cover rounded-2xl w-[132px] h-[74px] sm:w-[148px] sm:h-[84px] md:w-[160px] md:h-[90px] lg:w-[176px] lg:h-[100px] xl:w-[192px] xl:h-[108px] 2xl:w-[200px] 2xl:h-[112px]"
            />
          </div>
        </div>
      </Card>
    </Link >
  )
}


