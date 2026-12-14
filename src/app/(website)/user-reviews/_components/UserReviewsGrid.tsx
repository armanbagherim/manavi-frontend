"use client"

import { cn } from "@/lib/utils"
import { UserReview } from "@/types/user-review"
import UserReviewCard from "./UserReviewCard"
import "../styles/user-review-styles.css"

type UserReviewsGridProps = {
  reviews: UserReview[]
  className?: string
  columns?: 1 | 2 | 3 | 4
  maxHeight?: number | string
}

export default function UserReviewsGrid({
  reviews,
  className,
  columns = 3,
  maxHeight,
}: UserReviewsGridProps) {
  const columnClasses = {
    1: "grid-cols-1",
    2: "grid-cols-1 md:grid-cols-2",
    3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
  }

  // Compute per-card max height if a section-level maxHeight is provided
  const computeCardMaxHeight = (): number | undefined => {
    if (maxHeight === undefined) return undefined
    const numericMax = typeof maxHeight === "number" ? maxHeight : Number(String(maxHeight).replace(/[^0-9.]/g, ""))
    if (!numericMax || !Number.isFinite(numericMax)) return undefined
    const rows = Math.max(1, Math.ceil((reviews?.length || 0) / columns))
    // masonry vertical gutter is 16px between rows
    const gutterPx = 16
    const totalVerticalGutter = (rows - 1) * gutterPx
    const available = numericMax - totalVerticalGutter
    const perCard = Math.floor(available / rows)
    return Math.max(140, perCard)
  }

  const cardMaxHeight = computeCardMaxHeight()

  return (
    <div className={cn("grid items-start gap-4", columnClasses[columns], className)}>
          {!!reviews?.length && reviews.map((review) => (
            <UserReviewCard
              key={review.id}
              review={review}
              className="w-full"
              maxHeight={cardMaxHeight}
            />
          ))}
    </div>
  )
}
