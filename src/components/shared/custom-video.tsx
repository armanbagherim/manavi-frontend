"use client"

import { VideoPlayer } from "@/components/media"

export default function CustomVideo({ video }: { video: string }) {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-neutral-200 aspect-video w-full">
      <VideoPlayer src={video} />
    </div>
  )
}
