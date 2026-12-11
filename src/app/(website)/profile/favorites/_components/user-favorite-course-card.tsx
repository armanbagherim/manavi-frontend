"use client"

import { FavoriteCourse } from "@/lib/api/favorites"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import Link from "next/link"
import { toPersianDigits } from "@/components/ui/input"
import { ArrowDownIcon } from "@/icons"
import { useToggleFavorite } from "@/hooks/use-favorites"
import { TrashIcon } from "@/icons"
import { PlusIcon } from "lucide-react"
import { useRouter } from "next/navigation"

interface UserFavoriteCourseCardProps {
  course: FavoriteCourse
}

export function UserFavoriteCourseCard({
  course,
}: UserFavoriteCourseCardProps) {
  const { mutate: toggleFavorite, isPending } = useToggleFavorite()
  const router = useRouter()
  const handleRemove = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    toggleFavorite({
      contentType: "course",
      objectId: course.id,
      currentIsFavorite: true,
    })
  }

  return (
    <Card className="overflow-hidden bg-white rounded-lg border border-accent">
      <CardContent className="px-3 py-1">
        <Link href={`/courses/${course.id}/${course.slug}`}>
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Image */}
            <div className="relative w-full sm:w-32 aspect-square flex-shrink-0 mx-auto sm:mx-0">
              {course.image ? (
                <Image
                  src={course.image}
                  alt={course.title}
                  fill
                  className="object-cover rounded-lg"
                />
              ) : (
                <div className="w-full h-full bg-gray-200 rounded-lg flex items-center justify-center">
                  <div className="text-gray-400 text-xs text-center">
                    بدون تصویر
                  </div>
                </div>
              )}
            </div>

            {/* Content */}
            <div className="flex-1 flex flex-col sm:flex-row sm:justify-between min-w-0 gap-4">
              {/* Title and Badge */}
              <div className="flex-1 flex flex-col justify-between">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <p className="text-lg font-medium hover:text-neutral-600 transition-colors line-clamp-2 flex-1">
                    {course.title}
                  </p>
                  {course.has_bought && !course.is_watched && (
                    <Badge
                      variant={"secondary"}
                      className="text-sm px-3 py-1 whitespace-nowrap flex-shrink-0 font-extralight bg-gray-100 text-gray-700"
                    >
                      به اتمام رسیده
                    </Badge>
                  )}

                  {course.has_bought && course.is_watched && (
                    <Badge
                      variant="secondary"
                      className="text-sm px-3 py-1 whitespace-nowrap flex-shrink-0 font-extralight bg-gray-100 text-info-400"
                    >
                      در حال مشاهده
                    </Badge>
                  )}
                </div>

                {/* Price and Button */}
                <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-3">
                  <Button
                    variant="outline-black"
                    className="flex items-center rounded-xl h-10 text-xs tracking-[0.01px] hover:bg-neutral-50 hover:text-neutral-600"
                    onClick={handleRemove}
                    disabled={isPending}
                  >
                    <TrashIcon color="currentColor" />
                    <span className="text-sm">حذف از لیست</span>
                  </Button>
                  <div className="flex items-center gap-2">
                    {/* Price */}
                    {course.price > 0 && (
                      <div className="text-sm text-gray-600">
                        <span className="font-semibold text-lg text-gray-800">
                          {toPersianDigits(
                            (course.price).toLocaleString("fa-IR")
                          )}
                          <span className="text-xs text-gray-400 mr-1">
                            تومان
                          </span>
                        </span>
                      </div>
                    )}

                    {/* Button */}
                    {course.has_bought ? (
                      <Button
                        size="sm"
                        className="flex items-center gap-2 min-w-48 text-sm rounded-xl px-6 mr-2 md:mr-4"
                        asChild
                      >
                        <Button
                          onClick={() => {
                            router.push(`/courses/${course.id}/${course.slug}`)
                          }}
                          className="px-4"
                        >
                          مشاهده سرفصل ها
                          <ArrowDownIcon
                            className="size-4 rotate-90"
                            color="white"
                          />
                        </Button>
                      </Button>
                    ) : (
                      <Button
                        size="sm"
                        className="flex items-center gap-2 min-w-48 text-sm rounded-xl px-6 mr-2 md:mr-4"
                      >
                        <PlusIcon className="size-4" color="white" />
                        افزودن به سبد خرید
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Link>
      </CardContent>
    </Card>
  )
}
