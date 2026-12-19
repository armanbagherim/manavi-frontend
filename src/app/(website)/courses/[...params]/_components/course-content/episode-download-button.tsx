"use client"

import { useState } from "react"
import { Download, Loader2 } from "lucide-react"
import { useSession } from "next-auth/react"
import { toast } from "sonner"
import { cn } from "@/lib/utils"
import { downloadEpisodeFile } from "@/lib/api/courses"

interface EpisodeDownloadButtonProps {
  episodeId: number
  fileName?: string
  label?: string
}

export default function EpisodeDownloadButton({
  episodeId,
  fileName,
  label,
}: EpisodeDownloadButtonProps) {
  const { data: session } = useSession()
  const [state, setState] = useState<"idle" | "loading" | "error">("idle")

  const handleDownload = async () => {
    if (!session?.accessToken) {
      toast.error("برای دانلود جلسه، لطفاً وارد حساب کاربری خود شوید")
      return
    }

    setState("loading")
    try {
      await downloadEpisodeFile(episodeId, session.accessToken, fileName)
      setState("idle")
      toast.success("دانلود جلسه آغاز شد")
    } catch (error) {
      setState("error")
      toast.error(
        error instanceof Error ? error.message : "خطا در دانلود جلسه"
      )
    }
  }

  return (
    <button
      type="button"
      onClick={handleDownload}
      disabled={state === "loading"}
      aria-label={label ?? "دانلود جلسه"}
      title={label ?? "دانلود جلسه"}
      className={cn(
        "group relative flex size-10 shrink-0 items-center justify-center rounded-full",
        label && "h-11 w-auto gap-2 px-4 text-xs font-bold",
        "border border-primary/20 bg-primary/5 text-primary shadow-[0_10px_24px_-14px_rgba(14,180,141,0.7)]",
        "transition-colors duration-200 hover:border-primary/50 hover:bg-primary hover:text-white",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
        "disabled:cursor-not-allowed disabled:opacity-70",
        state === "error" && "border-red-300 bg-red-50 text-red-600"
      )}
    >
      {state === "loading" ? (
        <Loader2 className="size-4 animate-spin" />
      ) : (
        <Download className="size-[18px]" />
      )}
      {label && !state.includes("loading") ? <span>{label}</span> : null}
      <span className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-white/60" />
    </button>
  )
}
