"use client"

import {
  MediaPlayer,
  MediaProvider,
  useMediaState,
} from "@vidstack/react"
import { VideoOff } from "lucide-react"
import {
  DefaultVideoLayout,
  defaultLayoutIcons,
} from "@vidstack/react/player/layouts/default"
import { cn } from "@/lib/utils"
import { toVidstackSrc } from "./utils"

function VideoErrorState() {
  const error = useMediaState("error")
  if (!error) return null

  return (
    <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-2 bg-neutral-950/85 px-4 text-center text-white">
      <VideoOff className="size-7 text-white/70" />
      <p className="text-sm font-bold">ویدیو قابل پخش نیست.</p>
      <p className="text-[11px] text-white/60">
        امکان بارگذاری ویدیو وجود ندارد.
      </p>
    </div>
  )
}

export interface VideoPlayerProps {
  /** Direct media URL or a YouTube/Vimeo embed URL. */
  src: string
  title?: string
  poster?: string
  className?: string
  /** Extra classes applied to the player element (e.g. object-fit overrides). */
  mediaClassName?: string
  autoPlay?: boolean
  loop?: boolean
  muted?: boolean
}

/**
 * Unified Vidstack video player. Use it for every video in the app instead of
 * raw <video> tags, custom play overlays or third-party iframes.
 */
export default function VideoPlayer({
  src,
  title = "ویدیو",
  poster,
  className,
  mediaClassName,
  autoPlay = false,
  loop = false,
  muted = false,
}: VideoPlayerProps) {
  const source = toVidstackSrc(src)
  if (!source) return null

  return (
    <MediaPlayer
      title={title}
      src={source}
      poster={poster}
      playsInline
      autoPlay={autoPlay}
      loop={loop}
      muted={muted}
      className={cn(
        "aspect-video w-full overflow-hidden rounded-2xl bg-black",
        "[&_video]:h-full [&_video]:w-full [&_video]:object-cover",
        mediaClassName,
        className
      )}
    >
      <MediaProvider />
      <DefaultVideoLayout icons={defaultLayoutIcons} />
      <VideoErrorState />
    </MediaPlayer>
  )
}
