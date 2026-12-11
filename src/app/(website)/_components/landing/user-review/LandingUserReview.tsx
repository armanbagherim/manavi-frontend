import Link from "next/link"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ChevronLeft } from "lucide-react"
import { routes } from "@/constants/routes"
import type { UserReview } from "@/types/user-review"
import UserReviewsGrid from "@/app/(website)/user-reviews/_components/UserReviewsGrid"

type LandingUserReviewProps = {
  reviews: UserReview[]
  title?: string
  ctaText?: string
  className?: string
  columns?: 1 | 2 | 3 | 4
  limit?: number
  maxHeight?: number | string
}

export default function LandingUserReview({
  reviews,
  title = "دستاورد های شما از مسیر  شکرگزاری",
  ctaText = "مشاهده همه",
  className,
  columns = 3,
  limit = 6,
  maxHeight = 800,
}: LandingUserReviewProps) {
  const visible = reviews.slice(0, limit)

  return (
    visible.length > 0 && (
      <section
        className={cn("container flex flex-col gap-6", className)}
        dir="rtl"
        data-aos="fade-up"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-neutral-900">
            {title}
          </h2>

          <Button asChild variant="black" className="rounded-xl h-9 px-3 py-1.5 text-sm sm:h-10 sm:px-4 sm:py-2 sm:text-base">
            <Link href={routes.userReviews.list}>
              <ChevronLeft className="ms-1" />
              {ctaText}
            </Link>
          </Button>
        </div>

        {/* Grid */}
        <UserReviewsGrid reviews={visible} columns={columns} maxHeight={maxHeight} />
      </section>
    )
  )
}


