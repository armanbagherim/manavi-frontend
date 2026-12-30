"use client"

import Link from "next/link"
import { VideoPlayer } from "@/components/media"
import { cn } from "@/lib/utils"
import type { Banner } from "@/types/banner"

type OurGoalCardProps = {
  goal: Banner
  className?: string
}

export default function OurGoalCard({ goal, className }: OurGoalCardProps) {
  const card = (
    <article
      className={cn(
        "grid h-full items-start gap-5 rounded-2xl border border-neutral-200/70 bg-white p-3 sm:p-5",
        goal.video && "lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]",
      )}
      dir="rtl"
    >
      {goal.video && (
        <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-neutral-100">
          <VideoPlayer src={goal.video} className="aspect-auto h-full rounded-none" />
        </div>
      )}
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
