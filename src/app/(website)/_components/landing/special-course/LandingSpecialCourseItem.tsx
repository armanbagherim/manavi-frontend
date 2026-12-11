"use client"

import Link from "next/link"
import Image from "next/image"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn, formatNumber, formatPrice } from "@/lib/utils"
import type { Course } from "@/types/course"
import { ListChecksIcon, BookOpenTextIcon, GraduationCapIcon } from "lucide-react"
import routes from '@/constants/routes'
import { courseStatusFa, courseTypeFa } from "@/types/course"

type LandingSpecialCourseProps = {
  course: Course
  className?: string
  ctaText?: string
}

export default function LandingSpecialCourse({
  course,
  className,
  ctaText = "مشاهده و ثبت نام",
}: LandingSpecialCourseProps) {
  const hasDiscount = course.has_discount && course.final_price < course.price
  const discountPercent = hasDiscount
    ? Math.max(0, Math.min(100, Math.round(((course.price - course.final_price) / course.price) * 100)))
    : 0

  return (
    <section className={cn("", className)} dir="rtl">
      <div className="grid grid-cols-1 md:grid-cols-12">

        {/* Right: Hero highlight */}
        <div className="order-1 col-span-12 md:col-span-8">
          <Link href={`${routes.course.detail.replace("{id}", course.id.toString())}`} className="block h-full">
            <div className="relative overflow-hidden rounded-2xl rounded-bl-none rounded-br-none md:rounded-bl-2xl md:rounded-br-2xl bg-neutral-900 h-full min-h-[220px] sm:min-h-[260px] md:min-h-[320px]">
              {/* Course image */}
              {course.image ? (
                <Image
                  src={course.image}
                  alt={course.title}
                  fill
                  priority={false}
                  loading="lazy"
                  className="object-cover"
                />
              ) : null}
            </div>
          </Link>

        </div>
        {/* Left: Info card */}
        <Card className="order-2 col-span-12 md:col-span-4 rounded-3xl rounded-tr-none rounded-br-3xl md:rounded-br-none rounded-tl-none md:rounded-tl-3xl p-5 md:my-8">
          <div className="space-y-4">
            {/* Title compact */}
            <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-neutral-900 line-clamp-2 [text-shadow:0_4px_4px_rgba(0,0,0,0.25)] [font-feature-settings:'liga'_off,'clig'_off]">
              {course.title}
            </h3>

            {/* Facts list */}
            <div className="text-sm text-neutral-700 flex flex-col gap-2">
              {course.author ? (
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <GraduationCapIcon className="size-5 text-neutral-500" />
                    <span className='text-sm text-[#343330]'>مدرس دوره:</span>
                  </div>
                  <span className="text-lg font-semibold text-neutral-900">{course.author.full_name}</span>
                </div>
              ) : null}
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  <BookOpenTextIcon className="size-5 text-neutral-500" />
                  <span className='text-sm text-[#343330]'>نوع برگزاری:</span>
                </div>
                <span className="text-lg font-semibold text-neutral-900">{courseTypeFa[course.type]}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  <ListChecksIcon className="size-5 text-neutral-500" />
                  <span className='text-sm text-[#343330]'>وضعیت دوره:</span>
                </div>
                <span className="text-lg font-semibold text-neutral-900">{courseStatusFa[course.status]}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  <ListChecksIcon className="size-5 text-neutral-500" />
                  <span className='text-sm text-[#343330]'>تعداد جلسات:</span>
                </div>
                <span className="text-lg font-semibold text-neutral-900">{formatNumber(course.total_chapters_count)}</span>
              </div>
            </div>

            {course.sub_title && (
              <p className="text-sm text-neutral-700 mt-2 line-clamp-2">
                {course.sub_title}
              </p>
            )}

            {/* Price row */}
            {/* <div className="mt-4 bg-secondary rounded-2xl py-3 px-4">
              <div className="space-y-1">
                {course.is_free ? (
                  <div className="text-lg font-bold text-emerald-600">رایگان</div>
                ) : (
                  <div className="flex items-center justify-between">
                    {hasDiscount && !course.is_free ? (
                      <div className='flex items-center gap-2'>
                        <Badge className="rounded-sm bg-neutral-900 text-white px-3 py-1">{formatNumber(discountPercent)}٪</Badge>
                        <div className="text-lg font-bold text-neutral-500 line-through">
                          {formatPrice(course.price)} تومان
                        </div>
                      </div>
                    ) : null}
                    <div className="text-lg font-bold  text-neutral-900">
                      {formatPrice(hasDiscount ? course.final_price : course.price)} تومان
                    </div>
                  </div>
                )}
              </div> 
            </div> */}

            <div className="pt-2">
              <Button asChild className="w-full rounded-xl" variant="black">
                <Link href={`${routes.course.detail.replace("{id}", course.id.toString())}`}>{ctaText}</Link>
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}


