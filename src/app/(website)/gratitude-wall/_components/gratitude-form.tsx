"use client"

import { useEffect, useRef, useState } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { WaveformAudioPlayer } from "@/components/media"
import { createGratitudePost } from "@/lib/api/community"
import type { GratitudeCategory } from "@/types/community"
import {
  AudioLines,
  Mic,
  Square,
  Paperclip,
  Send,
  Sparkles,
  UserRoundX,
  X,
} from "lucide-react"

const CATEGORY_OPTIONS: { value: GratitudeCategory; label: string }[] = [
  { value: "general", label: "عمومی" },
  { value: "family", label: "خانواده" },
  { value: "work", label: "کار" },
  { value: "health", label: "سلامت" },
  { value: "spiritual", label: "معنوی" },
  { value: "other", label: "سایر" },
]

const MAX_TEXT_LENGTH = 2000

export default function GratitudeForm({
  onCreated,
}: {
  onCreated?: () => void
} = {}) {
  const { data: sessionData } = useSession()
  const router = useRouter()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const recorderRef = useRef<MediaRecorder | null>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const mountedRef = useRef(true)
  const [recording, setRecording] = useState(false)
  const [requestingMic, setRequestingMic] = useState(false)
  const [finishing, setFinishing] = useState(false)
  const [audioUrl, setAudioUrl] = useState("")
  const [text, setText] = useState("")
  const [audio, setAudio] = useState<File | null>(null)
  const [isAnonymous, setIsAnonymous] = useState(false)
  const [displayName, setDisplayName] = useState("")
  const [category, setCategory] = useState<GratitudeCategory | "">("")
  const [loading, setLoading] = useState(false)

  const accessToken = sessionData?.accessToken as string | undefined

  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
      if (timerRef.current) clearTimeout(timerRef.current)
      if (recorderRef.current?.state === "recording") recorderRef.current.stop()
      streamRef.current?.getTracks().forEach((track) => track.stop())
    }
  }, [])

  useEffect(() => {
    if (!audio) {
      setAudioUrl("")
      return
    }
    const url = URL.createObjectURL(audio)
    setAudioUrl(url)
    return () => URL.revokeObjectURL(url)
  }, [audio])

  const startRecording = async () => {
    if (recorderRef.current || requestingMic || finishing) return
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
      toast.error("ضبط صدا در این مرورگر یا اتصال پشتیبانی نمی‌شود؛ از بارگذاری فایل استفاده کنید.")
      return
    }
    setRequestingMic(true)
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      if (!mountedRef.current) {
        stream.getTracks().forEach((track) => track.stop())
        return
      }
      streamRef.current = stream
      const mime = ["audio/mp4", "audio/webm;codecs=opus", "audio/webm", "audio/ogg;codecs=opus", "audio/ogg"]
        .find((type) => MediaRecorder.isTypeSupported?.(type))
      const recorder = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream)
      const chunks: Blob[] = []
      let recorderFailed = false
      recorderRef.current = recorder
      recorder.ondataavailable = (event) => { if (event.data.size) chunks.push(event.data) }
      recorder.onerror = () => {
        recorderFailed = true
        if (timerRef.current) clearTimeout(timerRef.current)
        stream.getTracks().forEach((track) => track.stop())
        if (streamRef.current === stream) streamRef.current = null
        if (recorderRef.current === recorder) recorderRef.current = null
        if (mountedRef.current) {
          setRecording(false)
          setFinishing(false)
          toast.error("ضبط صدا ناموفق بود؛ دوباره تلاش کنید.")
        }
      }
      recorder.onstop = () => {
        if (timerRef.current) clearTimeout(timerRef.current)
        timerRef.current = null
        stream.getTracks().forEach((track) => track.stop())
        if (streamRef.current === stream) streamRef.current = null
        if (recorderRef.current === recorder) recorderRef.current = null
        if (!mountedRef.current) return
        setRecording(false)
        setFinishing(false)
        if (recorderFailed) return
        if (!chunks.length) {
          toast.error("صدایی ضبط نشد؛ دوباره تلاش کنید.")
          return
        }
        const type = recorder.mimeType || chunks[0].type
        const extension = type.includes("mp4") ? "m4a" : type.includes("ogg") ? "ogg" : type.includes("webm") ? "webm" : type.includes("wav") ? "wav" : type.includes("mpeg") ? "mp3" : type.includes("aac") ? "aac" : null
        if (!extension) {
          toast.error("فرمت ضبط‌شده توسط این مرورگر پشتیبانی نمی‌شود؛ لطفاً فایل صوتی بارگذاری کنید.")
          return
        }
        if (chunks.reduce((size, chunk) => size + chunk.size, 0) > 10 * 1024 * 1024) {
          toast.error("حجم فایل صوتی باید حداکثر ۱۰ مگابایت باشد.")
          return
        }
        setAudio(new File(chunks, `gratitude-recording.${extension}`, { type }))
        if (fileInputRef.current) fileInputRef.current.value = ""
      }
      recorder.start()
      setRecording(true)
      timerRef.current = setTimeout(() => {
        if (recorder.state === "recording") {
          setFinishing(true)
          recorder.stop()
          toast.info("حداکثر زمان ضبط دو دقیقه است.")
        }
      }, 118000)
    } catch (error) {
      streamRef.current?.getTracks().forEach((track) => track.stop())
      streamRef.current = null
      recorderRef.current = null
      if (error instanceof DOMException && (error.name === "NotAllowedError" || error.name === "SecurityError")) {
        toast.error("دسترسی به میکروفون داده نشد. مجوز میکروفون مرورگر را بررسی کنید.")
      } else {
        toast.error("شروع ضبط ممکن نشد. میکروفون و تنظیمات مرورگر را بررسی کنید.")
      }
    } finally {
      if (mountedRef.current) setRequestingMic(false)
    }
  }

  const handleSubmit = async () => {
    if (!accessToken) {
      toast.error("لطفاً ابتدا وارد حساب کاربری خود شوید")
      router.push("/login")
      return
    }
    if (recording || requestingMic || finishing) {
      toast.error("ابتدا ضبط صدا را متوقف کنید.")
      return
    }
    if (!text.trim() && !audio) {
      toast.error("لطفاً متن یا فایل صوتی ارسال کنید")
      return
    }
    setLoading(true)
    try {
      await createGratitudePost(
        {
          text: text.trim() || undefined,
          audio,
          is_anonymous: isAnonymous,
          display_name: displayName.trim() || undefined,
          category: category || undefined,
        },
        accessToken
      )
      toast.success("پیام شما ثبت شد و پس از تایید منتشر می‌گردد")
      setText("")
      setAudio(null)
      setIsAnonymous(false)
      setDisplayName("")
      setCategory("")
      if (fileInputRef.current) fileInputRef.current.value = ""
      onCreated?.()
      router.refresh()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "خطا در ارسال پیام")
    } finally {
      setLoading(false)
    }
  }

  return (
    <section
      id="gratitude-form"
      className="relative overflow-hidden rounded-[28px] border border-neutral-200/70 bg-white p-5 shadow-[0_24px_70px_-45px_rgba(14,180,141,0.45)] sm:p-7"
    >
      <div
        className="pointer-events-none absolute -left-16 -top-16 size-48 rounded-full bg-primary/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative flex flex-col gap-5">
        <div className="flex items-start gap-3">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <Sparkles className="size-5" />
          </span>
          <div className="flex flex-col gap-1">
            <h2 className="text-base font-extrabold text-neutral-900 sm:text-lg">
              تجربه خود را به اشتراک بگذارید
            </h2>
            <p className="text-xs leading-6 text-neutral-500 sm:text-sm">
              یک لحظه شکرگزاری، ممکن است چراغ راه همراه دیگری باشد.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-3">
            <label
              htmlFor="gratitude-text"
              className="text-xs font-bold text-neutral-700 sm:text-sm"
            >
              متن پیام
            </label>
            <span className="text-[11px] text-neutral-400">
              {text.length.toLocaleString("fa-IR")} /{" "}
              {MAX_TEXT_LENGTH.toLocaleString("fa-IR")}
            </span>
          </div>
          <Textarea
            id="gratitude-text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="امروز بابت چه چیزی شکرگزار هستم..."
            className="min-h-[130px] resize-none rounded-2xl border-neutral-200 bg-neutral-50/50 px-4 py-3 text-sm leading-7 placeholder:text-neutral-400 focus-visible:border-primary focus-visible:ring-primary/15"
            maxLength={MAX_TEXT_LENGTH}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <label
              htmlFor="gratitude-category"
              className="text-xs font-bold text-neutral-700 sm:text-sm"
            >
              دسته‌بندی
              <span className="ms-1 font-normal text-neutral-400">(اختیاری)</span>
            </label>
            <select
              id="gratitude-category"
              value={category}
              onChange={(e) => setCategory(e.target.value as GratitudeCategory | "")}
              className="h-11 rounded-2xl border border-neutral-200 bg-neutral-50/50 px-3 text-sm text-neutral-700 outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
            >
              <option value="">بدون دسته‌بندی</option>
              {CATEGORY_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="gratitude-display-name"
              className="text-xs font-bold text-neutral-700 sm:text-sm"
            >
              نام نمایشی
              <span className="ms-1 font-normal text-neutral-400">(اختیاری)</span>
            </label>
            <Input
              id="gratitude-display-name"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="مثلاً: یکی از همراهان"
              maxLength={60}
              className="h-11 rounded-2xl border-neutral-200 bg-neutral-50/50 px-3 focus-visible:border-primary focus-visible:ring-primary/15"
            />
          </div>
        </div>

        <label className="flex cursor-pointer items-center justify-between gap-4 rounded-2xl border border-neutral-200 bg-neutral-50/50 px-4 py-3 transition hover:border-primary/30">
          <span className="flex items-center gap-2.5">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-white text-neutral-400 shadow-sm">
              <UserRoundX className="size-4" />
            </span>
            <span className="flex flex-col">
              <span className="text-xs font-bold text-neutral-800 sm:text-sm">
                ارسال به‌صورت ناشناس
              </span>
              <span className="text-[11px] text-neutral-400">
                نام شما در کنار پیام نمایش داده نمی‌شود.
              </span>
            </span>
          </span>
          <input
            type="checkbox"
            checked={isAnonymous}
            onChange={(e) => setIsAnonymous(e.target.checked)}
            className="peer sr-only"
          />
          <span
            aria-hidden="true"
            className="relative h-6 w-11 shrink-0 rounded-full bg-neutral-300 transition-colors after:absolute after:right-0.5 after:top-0.5 after:size-5 after:rounded-full after:bg-white after:shadow-sm after:transition-transform peer-checked:bg-primary peer-checked:after:-translate-x-5 peer-focus-visible:ring-4 peer-focus-visible:ring-primary/20"
          />
        </label>

        <div className="flex flex-col gap-3 border-t border-neutral-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept="audio/*"
              className="hidden"
              onChange={(e) => setAudio(e.target.files?.[0] || null)}
            />
            <button
              type="button"
              disabled={recording || requestingMic || finishing}
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex h-10 max-w-full items-center gap-2 rounded-xl border border-dashed border-neutral-300 bg-white px-3 text-xs font-bold text-neutral-600 transition hover:border-primary/40 hover:text-primary-800"
            >
              {audio ? (
                <AudioLines className="size-4 shrink-0 text-primary" />
              ) : (
                <Paperclip className="size-4 shrink-0" />
              )}
              <span className="truncate">
                {audio ? audio.name : "پیوست پیام صوتی"}
              </span>
            </button>
            <button
              type="button"
              disabled={requestingMic || finishing}
              onClick={() => {
                if (recording && recorderRef.current?.state === "recording") {
                  setFinishing(true)
                  recorderRef.current.stop()
                } else if (!recording) {
                  void startRecording()
                }
              }}
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-primary/30 px-3 text-xs font-bold text-primary"
            >
              {recording ? <Square className="size-4" /> : <Mic className="size-4" />}
              {requestingMic ? "در انتظار مجوز میکروفون..." : finishing ? "آماده‌سازی صدا..." : recording ? "پایان ضبط" : "ضبط صدا"}
            </button>
            {audio && (
              <button
                type="button"
                onClick={() => {
                  setAudio(null)
                  if (fileInputRef.current) fileInputRef.current.value = ""
                }}
                className="flex size-8 shrink-0 items-center justify-center rounded-full text-neutral-400 transition hover:bg-red-50 hover:text-red-500"
                aria-label="حذف فایل صوتی"
              >
                <X className="size-4" />
              </button>
            )}
          </div>

          <Button
            onClick={handleSubmit}
            disabled={loading || recording || requestingMic || finishing}
            className="h-11 w-full rounded-xl bg-primary px-6 text-sm font-bold text-white transition hover:bg-primary/90 sm:w-auto"
          >
            <Send className="size-4" />
            {loading ? "در حال ارسال..." : "ثبت پیام"}
          </Button>
        </div>

        {audioUrl && <WaveformAudioPlayer src={audioUrl} title="پیش‌نمایش پیام صوتی" compact />}

        <p className="text-center text-[11px] text-neutral-400 sm:text-start">
          پیام شما پس از بررسی و تایید تیم طریق شکرگزاری منتشر می‌شود.
        </p>
      </div>
    </section>
  )
}
