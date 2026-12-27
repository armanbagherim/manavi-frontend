"use client"

import Link from "next/link"
import { useState } from "react"
import Image from "next/image"
import { VideoPlayer } from "@/components/media"
import { cn } from "@/lib/utils"
import type { Banner } from "@/types/banner"

type OurGoalCardProps = {
  goal: Banner
  fallbackImage?: string | null
  preferFallbackImage?: boolean
  className?: string
}

function GoalMedia({ goal, fallbackImage, preferFallbackImage = false }: { goal: Banner; fallbackImage?: string | null; preferFallbackImage?: boolean }) {
  const [failed, setFailed] = useState(false)
  const image = failed && preferFallbackImage ? "/assets/abdi-spiritual-goals.jpg" : (preferFallbackImage ? fallbackImage : goal.image) || goal.image || fallbackImage
  if (image) {
    return (
      <Image
        src={image}
        alt={preferFallbackImage ? "علیرضا عبدی در بخش اهداف معنوی" : "تصویر مرتبط با هدف معنوی"}
        fill
        sizes="(min-width: 1024px) 480px, 100vw"
        loading="lazy"
        className="object-cover object-center"
        onError={() => setFailed(true)}
        priority={false}
      />
    )
  }

  if (goal.video) {
    return (
      <VideoPlayer
        src={goal.video}
        className="aspect-auto h-full rounded-none"
      />
    )
  }

  return <div className="absolute inset-0 bg-neutral-100" />
}

export default function OurGoalCard({ goal, fallbackImage, preferFallbackImage, className }: OurGoalCardProps) {
  const card = (
    <article
      className="grid h-full items-start gap-5 rounded-2xl border border-neutral-200/70 bg-white p-3 sm:p-5 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]"
      dir="rtl"
    >
      <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-neutral-100">
        <GoalMedia goal={goal} fallbackImage={fallbackImage} preferFallbackImage={preferFallbackImage} />
      </div>

      <div className="min-w-0 px-1 pb-2 sm:px-2">
        <div
          className="prose prose-neutral max-w-none text-[15px] leading-8 text-neutral-700 sm:text-base [&_p]:my-2 [&_p]:leading-8"
          dangerouslySetInnerHTML={{ __html: goal.content ?? "" }}
        />
      </div>
    </article>
  )

  if (goal.url) {
    return (
      <Link href={goal.url} className={cn("block h-full", className)}>
        {card}
      </Link>
    )
  }

  return <div className={cn("h-full", className)}>{card}</div>
}
