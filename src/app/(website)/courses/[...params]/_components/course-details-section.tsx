"use client"
import { Badge } from '@/components/ui/badge'
import { Card } from "@/components/ui/card"
import { CourseDetail, courseStatusFa, courseTypeFa } from "@/types/course"
import Image from "next/image"
import { useMemo, useState } from "react"
import { FavoriteToggle } from "@/components/shared/favorite-toggle"
import { BookOpenTextIcon, ListChecksIcon, Clock3, Layers, PlayCircle } from 'lucide-react'
import { GraduationCapIcon } from 'lucide-react'
import { formatNumber, formatPrice } from '@/lib/utils'
import { QuantityControlButton } from "@/components/shared/quantity-control-button"
import FreeCourseEnrollButton from "./free-course-enroll-button"

type CourseLevel = NonNullable<CourseDetail["level"]>

const courseLevelFa: Record<CourseLevel, string> = {
  beginner: "سطح مبتدی",
  intermediate: "سطح متوسط",
  advanced: "پیشرفته",
}

interface CourseDetailsSectionProps {
  courseData: CourseDetail
}

export default function CourseDetailsSection({
  courseData,
}: CourseDetailsSectionProps) {
  const [imageError, setImageError] = useState(false)

  const discountPercent = useMemo(() => {
    return Math.round(((courseData.price - courseData.final_price) / courseData.price) * 100)
  }, [courseData.price, courseData.final_price])

  return (
    <Card className="relative overflow-hidden rounded-[28px] border-primary/15 bg-gradient-to-br from-white via-white to-primary/5 p-5 shadow-[0_24px_70px_-40px_rgba(14,180,141,0.45)] lg:p-7">
      <div className="absolute -top-20 -left-20 size-52 rounded-full bg-primary/10 blur-3xl" />
      <div className="relative flex flex-col gap-8 lg:flex-row">
        {/* Course Image */}
        <div className="w-full shrink-0 lg:w-[46%]">
          <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-neutral-200/70 bg-neutral-100 shadow-[0_18px_45px_-30px_rgba(15,23,42,0.45)]">
            {courseData.image && !imageError ? (
              <Image
                src={courseData.image}
                alt={courseData.title}
                fill
                className="object-cover"
                onError={() => setImageError(true)}
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-2 text-neutral-400">
                <PlayCircle className="size-10" />
                <span className="text-sm">تصویر دوره موجود نیست</span>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
            {courseData.type ? (
              <div className="absolute top-4 left-4 z-10">
                <Badge className="rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-neutral-900 shadow-sm backdrop-blur">
                  {courseTypeFa[courseData.type]}
                </Badge>
              </div>
            ) : null}
            {!!discountPercent && discountPercent > 0 && (
              <div className="absolute bottom-4 right-4 z-10">
                <Badge className="rounded-full bg-secondary px-3 py-1 text-xs font-extrabold text-neutral-900 shadow-sm">
                  {formatNumber(discountPercent)}٪ تخفیف
                </Badge>
              </div>
            )}
          </div>

          {/* Quick stats under image */}
          <div className="mt-4 grid grid-cols-3 gap-3">
            <div className="rounded-2xl border border-neutral-200/70 bg-white px-3 py-3 text-center">
              <Layers className="mx-auto size-4 text-primary" />
              <p className="mt-1.5 text-sm font-extrabold text-neutral-900">{formatNumber(courseData.total_chapters_count)}</p>
              <p className="text-[11px] font-medium text-neutral-400">فصل</p>
            </div>
            <div className="rounded-2xl border border-neutral-200/70 bg-white px-3 py-3 text-center">
              <PlayCircle className="mx-auto size-4 text-primary" />
              <p className="mt-1.5 text-sm font-extrabold text-neutral-900">{formatNumber(courseData.total_episodes_count)}</p>
              <p className="text-[11px] font-medium text-neutral-400">جلسه</p>
            </div>
            <div className="rounded-2xl border border-neutral-200/70 bg-white px-3 py-3 text-center">
              <Clock3 className="mx-auto size-4 text-primary" />
              <p className="mt-1.5 text-sm font-extrabold text-neutral-900">
                {courseData.total_time < 60
                  ? `${formatNumber(courseData.total_time)} دقیقه`
                  : `${formatNumber(Math.floor(courseData.total_time / 60))} ساعت`}
              </p>
              <p className="text-[11px] font-medium text-neutral-400">محتوا</p>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="flex w-full flex-col justify-between gap-6 lg:w-[54%]">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                {courseData.level && (
                  <span className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-bold text-primary">
                    {courseLevelFa[courseData.level]}
                  </span>
                )}
                <span className="inline-flex items-center rounded-full border border-neutral-200 bg-white px-3 py-1 text-xs font-bold text-neutral-600">
                  {courseStatusFa[courseData.status]}
                </span>
              </div>
              <h2 className="text-xl font-extrabold leading-8 text-neutral-900 sm:text-2xl sm:leading-9">
                {courseData.title}
              </h2>
            </div>
            <FavoriteToggle
              contentType="course"
              objectId={courseData.id}
              isFavorite={courseData.is_favorite}
              variant="button"
              showText={true}
              size="md"
            />
          </div>

          {/* Meta grid */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {courseData.author && (
              <div className="flex items-center gap-3 rounded-2xl border border-neutral-200/70 bg-white/80 p-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <GraduationCapIcon className="size-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] font-medium text-neutral-400">مدرس دوره</span>
                  <span className="block truncate text-sm font-bold text-neutral-900">{courseData.author}</span>
                </span>
              </div>
            )}
            <div className="flex items-center gap-3 rounded-2xl border border-neutral-200/70 bg-white/80 p-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-secondary/15 text-secondary-700">
                <BookOpenTextIcon className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-[11px] font-medium text-neutral-400">نوع برگزاری</span>
                <span className="block truncate text-sm font-bold text-neutral-900">{courseTypeFa[courseData.type]}</span>
              </span>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-neutral-200/70 bg-white/80 p-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <ListChecksIcon className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-[11px] font-medium text-neutral-400">وضعیت دوره</span>
                <span className="block truncate text-sm font-bold text-neutral-900">{courseStatusFa[courseData.status]}</span>
              </span>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-neutral-200/70 bg-white/80 p-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <PlayCircle className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-[11px] font-medium text-neutral-400">تعداد جلسات</span>
                <span className="block truncate text-sm font-bold text-neutral-900">{formatNumber(courseData.total_episodes_count)} جلسه</span>
              </span>
            </div>
          </div>

          {/* Progress (when bought / in progress) */}
          {courseData.progress > 0 && (
            <div className="rounded-2xl border border-primary/15 bg-primary/5 p-4">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-neutral-600">پیشرفت شما در دوره</span>
                <span className="text-primary">{formatNumber(courseData.progress)}٪</span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-white">
                <div
                  className="h-full rounded-full bg-gradient-to-l from-primary to-secondary transition-all duration-500"
                  style={{ width: `${Math.min(100, courseData.progress)}%` }}
                />
              </div>
            </div>
          )}

          {/* Pricing and purchase */}
          <div className="flex flex-col gap-4 rounded-3xl border border-neutral-200/70 bg-white p-4 shadow-[0_16px_45px_-36px_rgba(15,23,42,0.5)] sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              {courseData.has_discount && courseData.price ? (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-medium text-neutral-400 line-through">
                    {formatPrice(courseData.price)}
                  </span>
                  <Badge className="rounded-full bg-neutral-900 px-2.5 py-0.5 text-[11px] font-bold text-white">
                    {formatNumber(discountPercent)}٪
                  </Badge>
                  <span className="text-lg font-extrabold text-neutral-900">
                    {formatPrice(courseData.final_price)} <span className="text-xs font-bold text-neutral-400">تومان</span>
                  </span>
                </div>
              ) : courseData.price > 0 ? (
                <p className="text-lg font-extrabold text-neutral-900">
                  {formatPrice(courseData.price)} <span className="text-xs font-bold text-neutral-400">تومان</span>
                </p>
              ) : (
                <p className="text-lg font-extrabold text-primary">رایگان</p>
              )}
              <p className="mt-1 text-[11px] font-medium text-neutral-400">
                دسترسی مادام‌العمر به همه جلسات
              </p>
            </div>
            {!courseData.has_bought && courseData.is_free && (
              <FreeCourseEnrollButton courseId={courseData.id} />
            )}
            {!courseData.has_bought && !courseData.is_free && (
              <QuantityControlButton
                itemId={courseData.id}
                addButtonText="خرید دوره"
                loadingText="در حال خرید دوره..."
                type="course"
                className="w-full shrink-0 sm:w-auto sm:min-w-[230px]"
              />
            )}
            {courseData.has_bought && (
              <span className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-primary/20 bg-gradient-to-l from-primary/15 to-primary/5 px-5 text-sm font-extrabold text-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]">
                <PlayCircle className="size-5" />
                در حال یادگیری
              </span>
            )}
          </div>
        </div>
      </div>
    </Card>
  )
}
