"use client"

import Link from "next/link"
import Image from "next/image"
import { VideoPlayer } from "@/components/media"
import { cn } from "@/lib/utils"
import type { Banner } from "@/types/banner"

type OurGoalCardProps = {
  goal: Banner
  className?: string
}

function GoalMedia({ goal }: { goal: Banner }) {
  if (goal.image) {
    return (
      <Image
        src={goal.image}
        alt="هدف"
        fill
        sizes="(min-width: 1024px) 420px, (min-width: 640px) 320px, 45vw"
        loading="lazy"
        className="object-cover"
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

export default function OurGoalCard({ goal, className }: OurGoalCardProps) {
  const card = (
    <article
      className="flex h-full items-stretch overflow-hidden rounded-2xl border border-neutral-200/70 bg-white transition-colors hover:border-neutral-300"
      dir="rtl"
    >
      <div className="relative w-[38%] shrink-0 overflow-hidden sm:w-[42%]">
        <GoalMedia goal={goal} />
      </div>

      <div className="flex min-w-0 flex-1 items-center p-4 sm:p-5">
        <div
          className="prose prose-neutral prose-sm max-w-none text-neutral-700"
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
