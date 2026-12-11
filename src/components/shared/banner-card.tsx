"use client"

import Image from "next/image"
import Link from "next/link"
import CustomVideo from "@/components/shared/custom-video"
import type { Banner } from "@/types/banner"

type BannerCardProps = {
  banner: Banner
  className?: string
}

export default function BannerCard({ banner, className }: BannerCardProps) {
  const media = banner.image ? (
    <Image
      src={banner.image}
      alt={banner.content ?? "banner"}
      width={1280}
      height={720}
      className="h-full w-full object-cover rounded-2xl"
      priority={false}
    />
  ) : banner.video ? (
    <CustomVideo video={banner.video} />
  ) : null

  if (!media) return null

  const content = (
    <div className={className}>
      {media}
    </div>
  )

  if (banner.image && banner.url) {
    return (
      <Link href={banner.url} className="block h-full">
        {content}
      </Link>
    )
  }

  return content
}


