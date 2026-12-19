"use client"

import React, { useTransition, useEffect, useRef, useState } from "react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  AudioLines,
  Check,
  CircleHelp,
  Clock3,
  FileText,
  Image as ImageIcon,
  LockKeyhole,
  Video,
} from "lucide-react"
import { Chapter } from "@/types/course"
import { cn } from "@/lib/utils"
import { Separator } from "@/components/ui/separator"
import { markEpisodeWatched } from "@/lib/api/courses"
import { useSession } from "next-auth/react"
import { toast } from "sonner"
import EpisodeDownloadButton from "./episode-download-button"
import { WaveformAudioPlayer } from "@/components/media"

interface CourseContentProps {
  chapters: Chapter[]
  has_access: boolean
  className?: string
  latestWatchedChapter?: number | null
  scrollToChapter?: boolean
}

const PERSIAN_DIGITS = "۰۱۲۳۴۵۶۷۸۹"
const toFaDigits = (value: string): string =>
  value.replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)])

/** Backend duration (seconds) → readable Persian clock. */
const formatDuration = (seconds?: number | null): string | null => {
  if (typeof seconds !== "number" || seconds <= 0) return null
  const total = Math.floor(seconds)
  const hours = Math.floor(total / 3600)
  const minutes = Math.floor((total % 3600) / 60)
  const secs = total % 60
  const clock =
    hours > 0
      ? `${hours}:${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`
      : `${minutes}:${String(secs).padStart(2, "0")}`
  return toFaDigits(clock)
}

/** Premium tinted tile instead of oversized raw icons. */
function getFileIcon(fileFormat?: string | null, file?: string | null, hasAccess = false) {
  const format = (fileFormat || "").toLowerCase()
  const path = (file || "").toLowerCase()

  let kind: "audio" | "video" | "pdf" | "image" | "locked" | "unknown" =
    "unknown"
  if (format === "mp3" || format === "wav" || format === "m4a" || format === "aac")
    kind = "audio"
  else if (format === "mp4" || format === "webm" || format === "mov")
    kind = "video"
  else if (format === "pdf") kind = "pdf"
  else if (["png", "jpg", "jpeg", "webp"].includes(format)) kind = "image"
  else if (/\.(mp3|wav|m4a|aac)$/.test(path)) kind = "audio"
  else if (/\.(mp4|webm|mov|mkv)$/.test(path)) kind = "video"
  else if (/\.pdf$/.test(path)) kind = "pdf"
  else if (/\.(png|jpg|jpeg|webp)$/.test(path)) kind = "image"
  else if (!file) kind = hasAccess ? "unknown" : "locked"

  const config = {
    audio: {
      icon: AudioLines,
      className: "bg-primary/10 text-primary ring-primary/15",
    },
    video: {
      icon: Video,
      className: "bg-sky-50 text-sky-600 ring-sky-100",
    },
    pdf: {
      icon: FileText,
      className: "bg-rose-50 text-rose-600 ring-rose-100",
    },
    image: {
      icon: ImageIcon,
      className: "bg-amber-50 text-amber-600 ring-amber-100",
    },
    locked: {
      icon: LockKeyhole,
      className: "bg-neutral-100 text-neutral-400 ring-neutral-200",
    },
    unknown: {
      icon: CircleHelp,
      className: "bg-neutral-100 text-neutral-400 ring-neutral-200",
    },
  }[kind]

  const Icon = config.icon
  return (
    <span
      className={cn(
        "flex size-10 shrink-0 items-center justify-center rounded-xl ring-1",
        config.className
      )}
    >
      <Icon className="size-[18px]" strokeWidth={1.8} />
    </span>
  )
}

export default function CourseContent({
  chapters,
  has_access,
  className,
  latestWatchedChapter,
  scrollToChapter = false,
}: CourseContentProps) {
  const [isPending, startTransition] = useTransition()
  const { data: session } = useSession()
  const accordionRef = useRef<HTMLDivElement>(null)
  const chipsRef = useRef<HTMLDivElement>(null)
  const markedRef = useRef<Set<number>>(new Set())

  const findLatestWatchedChapter = () => {
    if (latestWatchedChapter) return latestWatchedChapter
    let latestChapterId: number | null = null
    let latestEpisodeIndex = -1

    chapters.forEach((chapter) => {
      chapter.episodes.forEach((episode, index) => {
        if (episode.is_watched && index > latestEpisodeIndex) {
          latestEpisodeIndex = index
          latestChapterId = chapter.id
        }
      })
    })
    return latestChapterId
  }

  const latestWatchedChapterId = findLatestWatchedChapter()

  const [openValue, setOpenValue] = useState<string>(
    latestWatchedChapterId ? `chapter-${latestWatchedChapterId}` : ""
  )

  useEffect(() => {
    if (!scrollToChapter || !accordionRef.current) return
    const active = accordionRef.current.querySelector(
      '[data-state="open"]'
    ) as HTMLElement | null
    active?.scrollIntoView({ behavior: "smooth", block: "center" })
  }, [scrollToChapter, latestWatchedChapterId])

  const scrollToChapterItem = (chapterId: number) => {
    requestAnimationFrame(() => {
      const el = document.getElementById(`chapter-item-${chapterId}`)
      el?.scrollIntoView({ behavior: "smooth", block: "center" })
    })
  }

  const markAsWatched = (episodeId: number) => {
    if (!session?.accessToken || isPending) return
    if (markedRef.current.has(episodeId)) return
    markedRef.current.add(episodeId)

    startTransition(async () => {
      try {
        await markEpisodeWatched(episodeId, session.accessToken!)
      } catch (error) {
        toast.error(
          error instanceof Error
            ? error.message
            : "خطا در بروزرسانی وضعیت مشاهده"
        )
      }
    })
  }

  if (!chapters?.length) {
    return (
      <div className={cn("py-8 text-center", className)}>
        <p className="text-muted-foreground">هیچ فصلی برای این دوره موجود نیست</p>
      </div>
    )
  }

  return (
    <div
      ref={accordionRef}
      className={cn("w-full", className)}
    >
      {/* Horizontal chapter navigator */}
      <div
        ref={chipsRef}
        className="mb-4 flex gap-2 overflow-x-auto pb-1 scrollbar-hide"
      >
        {chapters.map((chapter, chipIndex) => {
          const value = `chapter-${chapter.id}`
          const isOpen = openValue === value
          const isLatest = latestWatchedChapterId === chapter.id
          return (
            <button
              key={chapter.id}
              type="button"
              data-chip={value}
              onClick={(e) => {
                setOpenValue(isOpen ? "" : value)
                e.currentTarget.scrollIntoView({
                  behavior: "smooth",
                  inline: "center",
                  block: "nearest",
                })
                if (!isOpen) scrollToChapterItem(chapter.id)
              }}
              className={cn(
                "group inline-flex shrink-0 items-center gap-2 rounded-full border px-3 py-2 text-xs font-bold transition duration-300",
                isOpen
                  ? "border-primary bg-primary text-white shadow-[0_12px_25px_-12px_rgba(14,180,141,0.8)]"
                  : "border-neutral-200 bg-white text-neutral-600 hover:border-primary/40 hover:text-primary"
              )}
            >
              <span
                className={cn(
                  "flex size-5 shrink-0 items-center justify-center rounded-full text-[10px] font-extrabold",
                  isOpen
                    ? "bg-white/25 text-white"
                    : "bg-primary/10 text-primary"
                )}
              >
                {toFaDigits(String(chipIndex + 1))}
              </span>
              <span className="max-w-[170px] truncate">{chapter.title}</span>
              {isLatest && (
                <span
                  className={cn(
                    "size-1.5 shrink-0 rounded-full",
                    isOpen ? "bg-white" : "bg-primary"
                  )}
                />
              )}
            </button>
          )
        })}
      </div>

      <Accordion
        type="single"
        collapsible
        className="w-full space-y-3 py-1"
        value={openValue}
        onValueChange={setOpenValue}
      >
        {chapters.map((chapter, chapterIndex) => (
          <AccordionItem
            key={chapter.id}
            id={`chapter-item-${chapter.id}`}
            value={`chapter-${chapter.id}`}
            className="scroll-mt-32 overflow-hidden rounded-2xl border border-neutral-200/80 bg-white shadow-[0_14px_40px_-38px_rgba(15,23,42,0.4)] transition-colors data-[state=open]:border-primary/25 data-[state=open]:bg-primary/[0.015]"
          >
            <AccordionTrigger className="group px-4 py-4 hover:no-underline data-[state=open]:border-b data-[state=open]:border-neutral-100 sm:px-5">
              <div className="flex w-full items-center gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-[12px] font-extrabold text-primary transition-colors group-data-[state=open]:bg-primary group-data-[state=open]:text-white">
                  {toFaDigits(String(chapterIndex + 1))}
                </span>
                <span className="min-w-0 flex-1 text-right text-sm font-extrabold text-neutral-900 sm:text-base">
                  {chapter.title}
                </span>
                {chapter.episodes?.length > 0 && (
                  <span className="hidden shrink-0 rounded-full bg-neutral-100 px-2.5 py-1 text-[10px] font-bold text-neutral-500 sm:inline-flex">
                    {toFaDigits(String(chapter.episodes.length))} جلسه
                  </span>
                )}
                {latestWatchedChapterId === chapter.id && (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-bold text-primary">
                    <span className="size-1.5 rounded-full bg-primary" />
                    در حال یادگیری
                  </span>
                )}
              </div>
            </AccordionTrigger>

            <AccordionContent className="p-0">
              <div className="space-y-1 p-2 sm:p-3">
                {chapter.episodes && chapter.episodes.length > 0 ? (
                  chapter.episodes.map((episode, episodeIndex) => {
                    const audioSrc = episode.file_url || episode.file
                    const hasEpisodeAccess = has_access && !!audioSrc
                    const durationText = formatDuration(episode.duration_seconds)
                    const fileName = (() => {
                      const cleanPath = audioSrc?.split("?")[0] || ""
                      const extension = cleanPath.match(/\.[a-z0-9]+$/i)
                      return `${episode.title}${extension ? extension[0] : ""}`
                    })()
                    // Questions attachments are PDFs etc.: they must not be
                    // rendered as (broken) audio players. Voice episodes keep
                    // the player; documents/videos get their own treatment.
                    const ext = (
                      episode.file_format ||
                      audioSrc?.split("?")[0].split(".").pop() ||
                      ""
                    ).toLowerCase()
                    const fileKind: "audio" | "video" | "file" = [
                      "mp4",
                      "webm",
                      "mov",
                      "mkv",
                      "m4v",
                    ].includes(ext)
                      ? "video"
                      : ["mp3", "wav", "m4a", "aac", "ogg", "flac", "opus"].includes(ext) || !ext
                        ? "audio"
                        : "file"

                    return (
                      <div
                        key={episode.id}
                        className="group/episode rounded-xl px-2 py-2.5 transition-colors hover:bg-neutral-50/80 sm:px-3"
                      >
                        <div className="flex items-center gap-3">
                          {getFileIcon(episode.file_format, episode.file, has_access)}
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-[13px] font-bold text-neutral-800 sm:text-sm">
                              {episode.title}
                            </p>
                            <div className="mt-0.5 flex flex-wrap items-center gap-2">
                              {durationText && (
                                <span className="inline-flex items-center gap-1 text-[10px] text-neutral-400">
                                  <Clock3 className="size-3" />
                                  {durationText}
                                </span>
                              )}
                              {episode.is_watched && (
                                <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-bold text-primary">
                                  <Check className="size-3" strokeWidth={2.5} />
                                  خوانده شد
                                </span>
                              )}
                              {has_access && !audioSrc && (
                                <span className="text-[10px] text-neutral-400">
                                  محتوای این جلسه هنوز بارگذاری نشده
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        {hasEpisodeAccess && fileKind === "audio" && (
                          <div className="mt-2 flex items-center gap-2 rounded-xl border border-neutral-100 bg-neutral-50/60 p-2">
                            <WaveformAudioPlayer
                              src={audioSrc || ""}
                              title={episode.title}
                              compact
                              durationSeconds={episode.duration_seconds}
                              className="min-w-0 flex-1"
                              onPlaybackEnded={() => markAsWatched(episode.id)}
                            />
                            {episode.is_downloadable && (
                              <EpisodeDownloadButton
                                episodeId={episode.id}
                                fileName={fileName}
                              />
                            )}
                          </div>
                        )}

                        {hasEpisodeAccess && fileKind === "video" && (
                          <div className="mt-2 flex flex-col gap-2 rounded-xl border border-neutral-100 bg-neutral-50/60 p-2">
                            <video
                              src={audioSrc || ""}
                              controls
                              preload="metadata"
                              playsInline
                              className="w-full rounded-lg"
                              onEnded={() => markAsWatched(episode.id)}
                            />
                            {episode.is_downloadable && (
                              <div className="flex justify-end">
                                <EpisodeDownloadButton
                                  episodeId={episode.id}
                                  fileName={fileName}
                                  label="دانلود فایل ویدیو"
                                />
                              </div>
                            )}
                          </div>
                        )}

                        {hasEpisodeAccess && fileKind === "file" && episode.is_downloadable && (
                          <div className="mt-2 flex items-center gap-2 rounded-xl border border-neutral-100 bg-neutral-50/60 p-2">
                            <p className="min-w-0 flex-1 truncate text-[11px] text-neutral-500">
                              {fileName}
                            </p>
                            <EpisodeDownloadButton
                              episodeId={episode.id}
                              fileName={fileName}
                              label={
                                episode.title.includes("سوال")
                                  ? "دانلود فایل سوالات"
                                  : "دانلود فایل"
                              }
                            />
                          </div>
                        )}

                        {episodeIndex < chapter.episodes.length - 1 && (
                          <Separator className="my-1 bg-neutral-100" />
                        )}
                      </div>
                    )
                  })
                ) : (
                  <p className="py-4 text-center text-sm text-neutral-400">
                    هیچ قسمتی در این فصل موجود نیست
                  </p>
                )}
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  )
}
