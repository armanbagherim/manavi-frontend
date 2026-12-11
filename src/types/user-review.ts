export type UserReviewStatus = "pending" | "approved" | "rejected"

export type UserReview = {
  id: number
  title: string
  description: string
  image: string | null
  image_url?: string | null
  video: string | null
  voice: string | null
  author_name: string | null
  alias?: string | null
  course_title?: string | null
  learning_path_title?: string | null
  status?: UserReviewStatus
  created_at: string
}

export type UserReviewDetail = UserReview

export type UserReviewsResponse = {
  results: UserReview[]
  count: number
  next: string | null
  previous: string | null
}

export type UserReviewSubmitResponse = {
  id: number
  status: "pending"
  message: string
}

// DTO for `/pages/user-reviews/` endpoint
export type UserReviewsPageDto = {
  hero_image: string
  hero_image_mobile: string
  reviews: UserReview[]
}
