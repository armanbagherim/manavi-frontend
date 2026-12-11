"use client"

import { useRef, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useSession } from "next-auth/react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { submitUserReview } from "@/lib/api/community"
import type { UserReviewSubmitResponse } from "@/types/user-review"
import {
  Check,
  Clock3,
  Image as ImageIcon,
  Mic,
  Send,
  ShieldCheck,
  Video,
  X,
} from "lucide-react"

type MediaKey = "image" | "video" | "voice"

const MEDIA_FIELDS: {
  key: MediaKey
  label: string
  hint: string
  accept: string
  icon: typeof ImageIcon
}[] = [
  { key: "image", label: "تصویر", hint: "JPG یا PNG", accept: "image/*", icon: ImageIcon },
  { key: "video", label: "ویدیو", hint: "MP4 یا MOV", accept: "video/*", icon: Video },
  { key: "voice", label: "صدا", hint: "MP3 یا M4A", accept: "audio/*", icon: Mic },
]

export default function UserReviewSubmitForm() {
  const { data: sessionData } = useSession()
  const router = useRouter()
  const fileRefs = useRef<Record<MediaKey, HTMLInputElement | null>>({
    image: null,
    video: null,
    voice: null,
  })

  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [alias, setAlias] = useState("")
  const [files, setFiles] = useState<Record<MediaKey, File | null>>({
    image: null,
    video: null,
    voice: null,
  })
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<UserReviewSubmitResponse | null>(null)

  const accessToken = sessionData?.accessToken as string | undefined

  const handleFileChange = (key: MediaKey, file: File | null) => {
    setFiles((prev) => ({ ...prev, [key]: file }))
  }

  const removeFile = (key: MediaKey) => {
    setFiles((prev) => ({ ...prev, [key]: null }))
    if (fileRefs.current[key]) fileRefs.current[key]!.value = ""
  }

  const handleSubmit = async () => {
    if (!title.trim() || !description.trim()) {
      toast.error("لطفاً عنوان و متن تجربه خود را وارد کنید")
      return
    }
    if (!accessToken) {
      toast.error("لطفاً ابتدا وارد حساب کاربری خود شوید")
      router.push("/login")
      return
    }
    setLoading(true)
    try {
      const response = await submitUserReview(
        {
          title: title.trim(),
          description: description.trim(),
          alias: alias.trim() || undefined,
          image: files.image,
          video: files.video,
          voice: files.voice,
        },
        accessToken
      )
      setResult(response)
      toast.success("تجربه شما ثبت شد")
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "خطا در ارسال تجربه")
    } finally {
      setLoading(false)
    }
  }

  if (result) {
    return (
      <div className="relative overflow-hidden rounded-[28px] border border-primary/20 bg-gradient-to-br from-white via-white to-primary/5 px-6 py-12 text-center shadow-[0_24px_70px_-45px_rgba(14,180,141,0.45)] sm:px-10">
        <div
          className="pointer-events-none absolute -left-16 -top-20 size-56 rounded-full bg-primary/10 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative flex flex-col items-center gap-5">
          <span className="flex size-16 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Clock3 className="size-8" />
          </span>

          <div className="flex max-w-md flex-col gap-2">
            <h2 className="text-xl font-extrabold text-neutral-900 sm:text-2xl">
              تجربه شما با موفقیت ثبت شد
            </h2>
            <p className="text-sm leading-7 text-neutral-500">
              {result.message ||
                "پس از بررسی و تایید توسط تیم طریق شکرگزاری، تجربه شما در این صفحه منتشر خواهد شد."}
            </p>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-secondary/30 bg-secondary/10 px-4 py-1.5 text-xs font-bold text-secondary-800">
            <Clock3 className="size-3.5" />
            وضعیت: در انتظار تایید
          </span>

          <ol className="mt-2 flex w-full max-w-md items-center gap-2 text-[11px] font-bold">
            <li className="flex flex-1 items-center gap-1.5 text-primary-800">
              <span className="flex size-6 items-center justify-center rounded-full bg-primary text-white">
                <Check className="size-3.5" />
              </span>
              ثبت شد
            </li>
            <li className="h-px flex-1 bg-neutral-200" aria-hidden="true" />
            <li className="flex flex-1 items-center justify-center gap-1.5 text-amber-600">
              <span className="flex size-6 items-center justify-center rounded-full bg-secondary/20 text-secondary-800">
                <Clock3 className="size-3.5" />
              </span>
              بررسی
            </li>
            <li className="h-px flex-1 bg-neutral-200" aria-hidden="true" />
            <li className="flex flex-1 items-center justify-end gap-1.5 text-neutral-400">
              <span className="flex size-6 items-center justify-center rounded-full bg-neutral-100">
                <Check className="size-3.5" />
              </span>
              انتشار
            </li>
          </ol>

          <Button asChild variant="outline" className="mt-1 h-11 rounded-xl border-neutral-200 px-6">
            <Link href="/user-reviews">بازگشت به نظرات کاربران</Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6 rounded-[28px] border border-neutral-200/70 bg-white p-5 shadow-[0_24px_70px_-50px_rgba(15,23,42,0.4)] sm:p-7">
      <div className="flex items-center gap-3 border-b border-neutral-100 pb-5">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <ShieldCheck className="size-5" />
        </span>
        <div className="flex flex-col gap-1">
          <h2 className="text-base font-extrabold text-neutral-900 sm:text-lg">
            تجربه خود را بنویسید
          </h2>
          <p className="text-xs leading-6 text-neutral-500">
            هرچه تجربه شما صادقانه‌تر باشد، برای همراهان دیگر راهگشاتر است.
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-3">
          <label htmlFor="review-title" className="text-xs font-bold text-neutral-700 sm:text-sm">
            عنوان تجربه
          </label>
          <span className="text-[11px] text-neutral-400">
            {title.length.toLocaleString("fa-IR")} / ۱۵۰
          </span>
        </div>
        <Input
          id="review-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="مثلاً: تجربه من از مسیر شکرگزاری"
          maxLength={150}
          className="h-11 rounded-2xl border-neutral-200 bg-neutral-50/50 px-4 focus-visible:border-primary focus-visible:ring-primary/15"
        />
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-3">
          <label htmlFor="review-description" className="text-xs font-bold text-neutral-700 sm:text-sm">
            متن تجربه
          </label>
          <span className="text-[11px] text-neutral-400">
            {description.length.toLocaleString("fa-IR")} / ۴۰۰۰
          </span>
        </div>
        <Textarea
          id="review-description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="از کجا شروع کردید، چه تغییری را تجربه کردید و امروز چه احساسی دارید..."
          className="min-h-[170px] resize-none rounded-2xl border-neutral-200 bg-neutral-50/50 px-4 py-3 text-sm leading-7 placeholder:text-neutral-400 focus-visible:border-primary focus-visible:ring-primary/15"
          maxLength={4000}
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="review-alias" className="text-xs font-bold text-neutral-700 sm:text-sm">
          نام مستعار
          <span className="ms-1 font-normal text-neutral-400">(اختیاری)</span>
        </label>
        <Input
          id="review-alias"
          value={alias}
          onChange={(e) => setAlias(e.target.value)}
          placeholder="مثلاً: یک همنوا"
          maxLength={60}
          className="h-11 rounded-2xl border-neutral-200 bg-neutral-50/50 px-4 focus-visible:border-primary focus-visible:ring-primary/15"
        />
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-0.5">
          <span className="text-xs font-bold text-neutral-700 sm:text-sm">
            پیوست تصویر، ویدیو یا صدا
            <span className="ms-1 font-normal text-neutral-400">(اختیاری)</span>
          </span>
          <span className="text-[11px] text-neutral-400">
            می‌توانید برای تجربه خود یک فایل انتخاب کنید.
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {MEDIA_FIELDS.map(({ key, label, hint, accept, icon: Icon }) => {
            const file = files[key]
            return (
              <div key={key} className="flex flex-col gap-2">
                <input
                  ref={(element) => {
                    fileRefs.current[key] = element
                  }}
                  type="file"
                  accept={accept}
                  className="hidden"
                  onChange={(e) => handleFileChange(key, e.target.files?.[0] || null)}
                />
                <button
                  type="button"
                  onClick={() => fileRefs.current[key]?.click()}
                  className={`flex min-h-[74px] w-full items-center gap-3 rounded-2xl border border-dashed px-3.5 py-3 text-start transition ${
                    file
                      ? "border-primary/40 bg-primary/[0.04]"
                      : "border-neutral-300 bg-neutral-50/50 hover:border-primary/40 hover:bg-primary/[0.03]"
                  }`}
                >
                  <span
                    className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${
                      file ? "bg-primary/10 text-primary" : "bg-white text-neutral-400 shadow-sm"
                    }`}
                  >
                    <Icon className="size-4" />
                  </span>
                  <span className="flex min-w-0 flex-col">
                    <span className="text-xs font-bold text-neutral-800">
                      {file ? file.name.slice(0, 22) : `افزودن ${label}`}
                    </span>
                    <span className="text-[10px] text-neutral-400">
                      {file ? "فایل انتخاب شد" : hint}
                    </span>
                  </span>
                </button>
                {file && (
                  <button
                    type="button"
                    onClick={() => removeFile(key)}
                    className="inline-flex w-fit items-center gap-1 rounded-full px-1 text-[11px] font-medium text-red-500 transition hover:text-red-600"
                  >
                    <X className="size-3.5" />
                    حذف {label}
                  </button>
                )}
              </div>
            )
          })}
        </div>
      </div>

      <Button
        onClick={handleSubmit}
        disabled={loading}
        className="h-12 w-full rounded-xl bg-primary px-6 text-sm font-bold text-white hover:bg-primary/90"
      >
        <Send className="size-4" />
        {loading ? "در حال ارسال..." : "ارسال تجربه"}
      </Button>

      <p className="text-center text-[11px] leading-6 text-neutral-400">
        تجربه شما پس از بررسی و تایید، در صفحه نظرات کاربران منتشر می‌شود.
      </p>
    </div>
  )
}
