"use client"

import { cn } from "@/lib/utils"
import { UserReview } from "@/types/user-review"
import UserReviewCard from "./UserReviewCard"
import Masonry, { ResponsiveMasonry } from "react-responsive-masonry"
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
  const breakpointsMap: Record<1 | 2 | 3 | 4, Record<number, number>> = {
    1: { 0: 1 },
    2: { 0: 1, 768: 2 },
    3: { 0: 1, 768: 2, 1024: 3 },
    4: { 0: 1, 768: 2, 1024: 3, 1280: 4 },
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
    <div className={cn(className)}>
      <ResponsiveMasonry columnsCountBreakPoints={breakpointsMap[columns]}>
        <Masonry gutter="16px" className="user-review-masonry">
          {!!reviews?.length && reviews.map((review) => (
            <UserReviewCard
              key={review.id}
              review={review}
              className="w-full"
              maxHeight={cardMaxHeight}
            />
          ))}
        </Masonry>
      </ResponsiveMasonry>
    </div>
  )
}
