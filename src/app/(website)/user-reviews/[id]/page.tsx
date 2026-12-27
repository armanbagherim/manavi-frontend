import { publicName } from "@/lib/public-name"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Breadcrumb } from "@/components/ui/breadcrumb"
import { BackButton } from "@/components/shared"
import { VideoPlayer, WaveformAudioPlayer } from "@/components/media"
import { routes } from "@/constants/routes"
import { fetchUserReviewDetail } from "@/lib/api/community"
import type { UserReviewDetail } from "@/types/user-review"
import {
  ArrowLeft,
  AudioLines,
  BookOpenText,
  CalendarDays,
  Headphones,
  Image as ImageIcon,
  PenLine,
  Quote,
  Route,
  Video,
} from "lucide-react"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  try {
    const review = await fetchUserReviewDetail(Number(id))
    return {
      title: review.title || "تجربه کاربران",
      description: review.description?.slice(0, 160),
    }
  } catch {
    return { title: "تجربه کاربران" }
  }
}

function formatDate(dateStr: string) {
  try {
    return new Date(dateStr).toLocaleDateString("fa-IR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  } catch {
    return dateStr
  }
}

export default async function UserReviewDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const reviewId = Number(id)
  if (!Number.isFinite(reviewId)) notFound()

  let review: UserReviewDetail
  try {
    review = await fetchUserReviewDetail(reviewId)
  } catch {
    notFound()
  }

  const breadcrumbItems = [
    { label: "خانه", href: routes.home },
    { label: "نظرات کاربران", href: routes.userReviews.list },
    { label: review.title || "تجربه", isActive: true },
  ]

  const authorName = publicName(review.author_name, publicName(review.alias, "یکی از همنوایان"))
  const imageSrc = review.image_url || review.image

  const mediaType = review.video
    ? { label: "ویدیو", icon: Video }
    : review.voice
      ? { label: "پیام صوتی", icon: Headphones }
      : imageSrc
        ? { label: "تصویر", icon: ImageIcon }
        : { label: "روایت", icon: Quote }
  const MediaIcon = mediaType.icon

  return (
    <main className="container min-h-dvh px-4 pb-16 sm:px-5 lg:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 pt-6">
        <Breadcrumb items={breadcrumbItems} />
        <BackButton useStoredPath={true} fallbackPath="/user-reviews" variant="link" />
      </div>

      <article className="mx-auto flex w-full max-w-4xl flex-col gap-5">
        <header className="relative overflow-hidden rounded-[28px] border border-neutral-200/70 bg-gradient-to-br from-white via-white to-primary/5 p-5 sm:p-8">
          <div
            className="pointer-events-none absolute -left-20 -top-24 size-56 rounded-full bg-primary/10 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative flex flex-col gap-4">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/20 bg-white/80 px-3 py-1 text-[11px] font-bold text-primary backdrop-blur">
              <MediaIcon className="size-3.5" />
              {mediaType.label}
            </span>

            <h1 className="text-2xl font-extrabold leading-relaxed tracking-tight text-neutral-900 sm:text-3xl">
              {review.title}
            </h1>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-neutral-500">
              <span className="inline-flex items-center gap-1.5">
                <span className="flex size-7 items-center justify-center rounded-full bg-primary/10 text-[11px] font-extrabold text-primary-800">
                  {authorName.trim().charAt(0) || "ش"}
                </span>
                <span className="font-bold text-neutral-700">{authorName}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="size-3.5" />
                {formatDate(review.created_at)}
              </span>
              {review.course_title && (
                <span className="inline-flex items-center gap-1.5">
                  <BookOpenText className="size-3.5" />
                  {review.course_title}
                </span>
              )}
              {review.learning_path_title && (
                <span className="inline-flex items-center gap-1.5">
                  <Route className="size-3.5" />
                  {review.learning_path_title}
                </span>
              )}
            </div>
          </div>
        </header>

        <div className="overflow-hidden rounded-[28px] border border-neutral-200/70 bg-white shadow-[0_24px_70px_-52px_rgba(15,23,42,0.4)]">
          {review.video ? (
            <div className="bg-neutral-950">
              <VideoPlayer
                src={review.video}
                title={review.title}
                className="max-h-[70vh] rounded-none"
                mediaClassName="[&_video]:object-contain"
              />
            </div>
          ) : null}

          {imageSrc ? (
            // The image URL comes from the backend; a plain img avoids remote-pattern config.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={imageSrc}
              alt={review.title}
              className="max-h-[70vh] w-full bg-neutral-50 object-cover"
            />
          ) : null}

          {review.voice ? (
            <div className="flex flex-col gap-2 border-b border-neutral-100 bg-primary/[0.04] p-4 sm:p-5">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-primary-800">
                <AudioLines className="size-3.5" />
                پیام صوتی این تجربه
              </span>
              <WaveformAudioPlayer src={review.voice} title={review.title} />
            </div>
          ) : null}

          <div className="flex flex-col gap-6 p-5 sm:p-8">
            <p className="whitespace-pre-wrap text-sm leading-8 text-neutral-700 sm:text-base">
              {review.description}
            </p>

            <div className="flex flex-col gap-4 border-t border-neutral-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs leading-6 text-neutral-400">
                این تجربه توسط یکی از همراهان طریق شکرگزاری ثبت شده است.
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  href="/user-reviews"
                  className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-neutral-200 px-4 text-xs font-bold text-neutral-600 transition hover:border-primary/30 hover:text-primary-800"
                >
                  <ArrowLeft className="size-4" />
                  همه تجربه‌ها
                </Link>
                <Link
                  href="/user-reviews/submit"
                  className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-primary px-4 text-xs font-bold text-white transition hover:bg-primary/90"
                >
                  <PenLine className="size-4" />
                  ثبت تجربه خودتان
                </Link>
              </div>
            </div>
          </div>
        </div>
      </article>
    </main>
  )
}
