"use server"

import type { UserReviewsPageDto } from "@/types/user-review"
import { safeUserReview } from "@/lib/public-name"

export async function getUserReviewsPageData(): Promise<UserReviewsPageDto> {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_V1}/pages/user-reviews/`
  )

  if (!response.ok) {
    throw new Error("خطا در بارگذاری اطلاعات نظرات کاربران")
  }

  const data = await response.json() as UserReviewsPageDto
  return { ...data, reviews: (data.reviews ?? []).map(safeUserReview) }
}


