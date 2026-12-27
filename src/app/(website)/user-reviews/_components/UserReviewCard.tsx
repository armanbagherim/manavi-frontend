"use client"

import { publicName } from "@/lib/public-name"

import { cn } from "@/lib/utils"
import { Card } from "@/components/ui/card"
import Link from "next/link"
import {
  ArrowLeft,
  Headphones,
  ImageIcon,
  Quote,
  Video as VideoIcon,
} from "lucide-react"
import { UserReview } from "@/types/user-review"
import { useState } from "react"
import { VideoPlayer, WaveformAudioPlayer } from "@/components/media"

type UserReviewCardProps = {
  review: UserReview
  className?: string
  maxHeight?: number
}

function AuthorLine({ review }: { review: UserReview }) {
  const author = publicName(review.author_name, publicName(review.alias, "یکی از همنوایان"))
  return (
    <span className="truncate text-[11px] font-medium text-neutral-400">
      {author}
    </span>
  )
}

export default function UserReviewCard({
  review,
  className,
  maxHeight,
}: UserReviewCardProps) {
  const { title, description, video, voice, image, image_url } = review
  const imageSrc = image_url || image
  const [isHover, setIsHover] = useState(false)

  const mediaStyle = maxHeight ? { maxHeight } : undefined

  return (
    <Card
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)}
      className={cn(
        "group relative flex h-full w-full flex-col gap-0 overflow-hidden rounded-[28px] border border-neutral-200/70 bg-white p-0 shadow-[0_18px_50px_-40px_rgba(15,23,42,0.35)] transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_30px_70px_-42px_rgba(14,180,141,0.45)]",
        className
      )}
      dir="rtl"
    >
      {video ? (
        <div className="flex h-full flex-col">
          <div
            className={cn(
              "relative w-full overflow-hidden bg-neutral-900",
              maxHeight ? "flex-1" : "aspect-[16/10]"
            )}
            style={mediaStyle}
          >
            <VideoPlayer
              src={video}
              title={title}
              className="aspect-auto h-full rounded-none"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-neutral-950/75 via-neutral-950/10 to-transparent"
              aria-hidden="true"
            />
            <span className="pointer-events-none absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-sm">
              <VideoIcon className="size-3" />
              ویدیو
            </span>
            <div
              className={`pointer-events-none absolute inset-x-0 bottom-0 flex flex-col gap-1 p-4 transition-opacity duration-300 ${
                isHover ? "opacity-100" : "opacity-90"
              }`}
            >
              <Link
                href={`/user-reviews/${review.id}`}
                className="pointer-events-auto line-clamp-1 text-sm font-extrabold text-white drop-shadow-lg hover:underline"
              >
                {title}
              </Link>
              <p className="line-clamp-2 text-[11px] font-normal leading-5 text-white/80">
                {description}
              </p>
            </div>
          </div>
        </div>
      ) : voice ? (
        <div
          className={cn(
            "relative w-full overflow-hidden bg-[#0C3B33]",
            maxHeight ? "flex-1" : "aspect-[16/10]"
          )}
          style={mediaStyle}
        >
          <div
            className="absolute inset-0 opacity-60"
            style={{
              backgroundImage: "url('/assets/audio-mask-image.svg')",
              backgroundRepeat: "repeat-x",
              backgroundPosition: "center",
              backgroundSize: "auto 52px",
            }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#06231F]/90 via-[#0C3B33]/30 to-[#06231F]/95"
          />

          <span className="pointer-events-none absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-sm">
            <Headphones className="size-3" />
            پیام صوتی
          </span>

          <div
            className={`absolute inset-x-0 bottom-0 z-10 flex flex-col gap-3 p-4 transition-opacity duration-300 ${
              isHover ? "opacity-100" : "opacity-90"
            }`}
          >
            <WaveformAudioPlayer
              src={voice}
              compact
              className="rounded-xl bg-white/95 p-2 shadow-lg backdrop-blur"
            />
            <div className="flex flex-col gap-1">
              <h3 className="line-clamp-1 text-sm font-extrabold text-white drop-shadow-lg">
                {title}
              </h3>
              <p className="line-clamp-2 text-[11px] font-normal leading-5 text-white/80">
                {description}
              </p>
            </div>
          </div>
        </div>
      ) : imageSrc ? (
        <div className="flex h-full flex-col">
          <div
            className="relative w-full overflow-hidden bg-neutral-100"
            style={mediaStyle}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageSrc}
              alt={title}
              className={cn(
                "w-full object-cover transition duration-500 group-hover:scale-[1.03]",
                maxHeight ? "h-full" : "aspect-[4/3]"
              )}
              style={mediaStyle}
            />
            <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/85 px-2.5 py-1 text-[10px] font-bold text-neutral-700 backdrop-blur-sm">
              <ImageIcon className="size-3 text-primary" />
              تصویر
            </span>
          </div>

          <div className="flex flex-1 flex-col gap-2 p-5">
            <Link
              href={`/user-reviews/${review.id}`}
              className="line-clamp-2 text-base font-extrabold leading-7 text-neutral-900 transition hover:text-primary-800"
            >
              {title}
            </Link>
            <p className="line-clamp-3 text-sm leading-6 text-neutral-500">
              {description}
            </p>
            <div className="mt-auto flex items-center justify-between gap-3 border-t border-neutral-100 pt-3">
              <AuthorLine review={review} />
              <Link
                href={`/user-reviews/${review.id}`}
                className="inline-flex shrink-0 items-center gap-1 text-[11px] font-bold text-primary-800 transition hover:gap-2"
              >
                مطالعه تجربه
                <ArrowLeft className="size-3.5" />
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex h-full flex-col gap-3 p-5">
          <div className="flex items-start justify-between gap-3">
            <span className="flex size-10 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <Quote className="size-4" />
            </span>
            <AuthorLine review={review} />
          </div>

          <Link
            href={`/user-reviews/${review.id}`}
            className="line-clamp-2 text-base font-extrabold leading-7 text-neutral-900 transition hover:text-primary-800"
          >
            {title}
          </Link>

          <p className="line-clamp-6 text-sm leading-7 text-neutral-500">
            {description}
          </p>

          <div className="mt-auto border-t border-neutral-100 pt-3">
            <Link
              href={`/user-reviews/${review.id}`}
              className="inline-flex items-center gap-1 text-[11px] font-bold text-primary-800 transition hover:gap-2"
            >
              مطالعه تجربه
              <ArrowLeft className="size-3.5" />
            </Link>
          </div>
        </div>
      )}
    </Card>
  )
}
