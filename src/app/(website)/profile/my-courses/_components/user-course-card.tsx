"use client"

import { UserCourse } from "@/types/user-courses"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import Link from "next/link"
import { toPersianDigits } from "@/components/ui/input"
import { ArrowDownIcon } from "@/icons"
import { FavoriteToggle } from "@/components/shared"

interface UserCourseCardProps {
  course: UserCourse
}

export function UserCourseCard({ course }: UserCourseCardProps) {
  const isCompleted = course.progress_percentage === 100

  return (
    <Card className="overflow-hidden bg-white rounded-lg border border-accent">
      <CardContent className="px-3 py-1">
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Image */}
          <Link
            href={`/courses/${course.id}/${course.slug}`}
            className="relative w-full sm:w-32 aspect-square flex-shrink-0 mx-auto sm:mx-0"
          >
            <div className="w-full h-full">
              {course.image_url ? (
                <Image
                  src={course.image_url}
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
          </Link>

          {/* Content */}
          <div className="flex-1 flex flex-col sm:flex-row sm:justify-between min-w-0 gap-4">
            {/* Title and Badge */}
            <div className="flex-1 flex flex-col justify-between">
              <div className="flex items-start justify-between gap-2 mb-2">
                <Link
                  href={`/courses/${course.id}/${course.slug}`}
                  className="text-lg  font-medium  hover:text-neutral-600 transition-colors line-clamp-2 flex-1"
                >
                  {course.title}
                </Link>
                <Badge
                  variant="secondary"
                  className={`
                    text-sm px-3 py-1 whitespace-nowrap flex-shrink-0 font-extralight
                    ${isCompleted
                      ? "bg-gray-100 text-gray-700"
                      : "bg-gray-100 text-info-400"
                    }
                  `}
                >
                  {isCompleted ? "به اتمام رسیده" : "در حال مشاهده"}
                </Badge>
              </div>

              {/* Price and Button */}
              <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-3">
                <FavoriteToggle
                  contentType="course"
                  objectId={course.id}
                  isFavorite={course.is_favorite}
                  size="md"
                  variant="icon"
                />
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
                  <Button
                    size="sm"
                    className="flex items-center gap-2 min-w-48 text-sm rounded-xl px-6"
                    asChild
                  >
                    <Link
                      href={`/courses/${course.id}/${course.slug}${isCompleted ? "" : "?scrollToChapter=true"
                        }`}
                      className="px-4"
                    >
                      {isCompleted ? "مشاهده سرفصل ها" : "آخرین درس خوانده شده"}
                      <ArrowDownIcon
                        className="size-4 rotate-90"
                        color="white"
                      />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
