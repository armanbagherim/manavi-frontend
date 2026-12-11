"use client"

import React from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { CommentDto } from "@/types/comment"
import CommentWithActions from "./comment-with-actions"
import { usePaginatedData } from "@/hooks/use-infinite-fetch"
import { toFaDigits, getAvatarTone, getInitials } from "./utils"
import { useSession } from "next-auth/react"
import Link from "next/link"
import { routes } from "@/constants/routes"
import { Textarea } from "@/components/ui/textarea"
import { createComment } from "@/app/(website)/courses/data/comments"
import { toast } from "sonner"
import { usePathname, useSearchParams } from "next/navigation"
import {
  AlertCircle,
  Loader2,
  MessageCircle,
  Send,
  Sparkles,
} from "lucide-react"

type CommentSectionProps = {
  className?: string
  title?: string
  objectId: string
  contentType: "course" | "post" | "product"
  subject: string
  id?: string
}

function CommentSkeleton() {
  return (
    <div className="space-y-3" aria-hidden="true">
      {[0, 1, 2].map((index) => (
        <div
          key={index}
          className="animate-pulse rounded-2xl border border-neutral-200/70 bg-white p-4 motion-reduce:animate-none"
        >
          <div className="flex items-start gap-3">
            <span className="size-10 shrink-0 rounded-full bg-neutral-100" />
            <div className="min-w-0 flex-1 space-y-2">
              <div className="flex items-center justify-between gap-3">
                <span className="h-3 w-24 rounded-full bg-neutral-100" />
                <span className="h-2.5 w-16 rounded-full bg-neutral-100" />
              </div>
              <span className="block h-2.5 w-full rounded-full bg-neutral-100" />
              <span className="block h-2.5 w-4/5 rounded-full bg-neutral-100" />
            </div>
          </div>
          <div className="mt-4 flex gap-2 border-t border-neutral-100 pt-3">
            <span className="h-8 w-16 rounded-full bg-neutral-100" />
            <span className="h-8 w-16 rounded-full bg-neutral-100" />
          </div>
        </div>
      ))}
    </div>
  )
}

export default function CommentSection({
  className,
  title = "نظرات",
  objectId,
  contentType,
  subject,
  id,
}: CommentSectionProps) {
  const baseUrl = process.env.NEXT_PUBLIC_API_V1 as string
  const initialPath = `${baseUrl}/base/comments/?object_id=${objectId}&content_type=${contentType}`
  const { data: session, status } = useSession()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const callbackQuery = searchParams?.toString()
  const callbackUrl = callbackQuery ? `${pathname}?${callbackQuery}` : pathname
  const loginHref = `${routes.login}?callbackUrl=${encodeURIComponent(callbackUrl)}`

  const requestOptions = session?.accessToken
    ? ({
        headers: {
          Authorization: `Bearer ${session.accessToken}`,
        },
      } as RequestInit)
    : undefined

  const {
    items,
    data,
    isLoading,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
    refetch,
    isError,
    error,
  } = usePaginatedData<CommentDto>(initialPath, undefined, requestOptions, status)

  const listRef = React.useRef<HTMLDivElement>(null)
  const total = data?.pages?.[0]?.count ?? 0

  const onCreated = async () => {
    await refetch()
    if (listRef.current) {
      listRef.current.scrollTo({ top: 0, behavior: "smooth" })
    }
    toast.success("نظر شما ثبت شد و پس از تایید مدیر منتشر خواهد شد")
  }

  return (
    <Card
      id={id}
      className={cn(
        "w-full rounded-[28px] border border-neutral-200/70 bg-white p-4 shadow-[0_24px_70px_-50px_rgba(15,23,42,0.4)] sm:p-6",
        className
      )}
      dir="rtl"
    >
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/15">
            <MessageCircle className="size-5" strokeWidth={1.8} />
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-lg font-extrabold tracking-tight text-neutral-900 sm:text-xl">
                {title}
              </h2>
              <span className="inline-flex min-w-8 items-center justify-center rounded-full bg-neutral-100 px-2 py-0.5 text-[10px] font-extrabold text-neutral-500">
                {toFaDigits(total)}
              </span>
            </div>
            <p className="mt-1 text-[11px] leading-5 text-neutral-400 sm:text-xs">
              تجربه و دیدگاه خود را دربارهٔ {subject} با دیگران به اشتراک بگذارید.
            </p>
          </div>
        </div>
      </div>

      {status === "unauthenticated" ? (
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-primary/15 bg-primary/[0.04] px-4 py-3.5">
          <p className="text-[12px] font-semibold text-neutral-600">
            برای ثبت نظر، وارد حساب کاربری خود شوید.
          </p>
          <Button asChild size="sm" className="h-9 rounded-full bg-primary px-4 text-[11px] font-bold text-white hover:bg-primary-700">
            <Link href={loginHref}>ورود به حساب</Link>
          </Button>
        </div>
      ) : (
        <div className="mb-6 rounded-2xl border border-neutral-200/80 bg-neutral-50/60 p-3 sm:p-4">
          <AddCommentInline
            objectId={objectId}
            contentType={contentType}
            onCreated={onCreated}
          />
        </div>
      )}

      <div ref={listRef} className="max-h-[600px] overflow-y-auto px-0.5">
        {isLoading && items.length === 0 ? (
          <CommentSkeleton />
        ) : isError && items.length === 0 ? (
          <div className="flex flex-col items-center gap-3 rounded-2xl border border-red-100 bg-red-50/60 px-6 py-12 text-center">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-white text-red-500">
              <AlertCircle className="size-6" />
            </span>
            <div>
              <p className="text-sm font-extrabold text-neutral-900">
                نظرات بارگذاری نشدند
              </p>
              <p className="mt-1 text-[11px] text-neutral-500">
                {error instanceof Error
                  ? error.message
                  : "لطفاً دوباره تلاش کنید."}
              </p>
            </div>
            <Button
              size="sm"
              variant="outline"
              onClick={() => void refetch()}
              className="h-9 rounded-full px-4 text-[11px] font-bold"
            >
              تلاش مجدد
            </Button>
          </div>
        ) : items.length === 0 ? (
          <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-primary/25 bg-primary/[0.03] px-6 py-14 text-center">
            <span className="flex size-14 items-center justify-center rounded-2xl bg-white text-primary shadow-[0_16px_36px_-26px_rgba(14,180,141,0.8)]">
              <Sparkles className="size-6" />
            </span>
            <div className="max-w-xs">
              <h3 className="text-sm font-extrabold text-neutral-900">
                هنوز نظری ثبت نشده است
              </h3>
              <p className="mt-1 text-[11px] leading-5 text-neutral-500">
                اولین نفری باشید که دیدگاه خود را دربارهٔ {subject} میدهد.
              </p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {items.map((comment) => (
              <CommentWithActions
                key={comment.id}
                comment={comment}
                loginHref={loginHref}
              />
            ))}
          </div>
        )}
      </div>

      {hasNextPage && (
        <div className="mt-5 flex justify-center">
          <Button
            size="sm"
            variant="outline"
            onClick={() => void fetchNextPage()}
            disabled={isFetchingNextPage}
            className="h-10 rounded-full border-neutral-200 bg-white px-5 text-[11px] font-bold text-neutral-600 hover:border-primary/30 hover:bg-primary/5 hover:text-primary"
          >
            {isFetchingNextPage ? (
              <>
                <Loader2 className="size-3.5 animate-spin" />
                در حال بارگذاری...
              </>
            ) : (
              "مشاهده نظرات بیشتر"
            )}
          </Button>
        </div>
      )}
    </Card>
  )
}

function AddCommentInline({
  objectId,
  contentType,
  onCreated,
}: {
  objectId: string
  contentType: "course" | "post" | "product"
  onCreated?: () => void
}) {
  const { data: session, status } = useSession()
  const [value, setValue] = React.useState("")
  const [saving, setSaving] = React.useState(false)

  if (status !== "authenticated") return null

  const name = session?.user?.full_name || "کاربر"
  const handleSave = async () => {
    if (!value.trim() || saving) return
    try {
      setSaving(true)
      await createComment(
        objectId,
        contentType,
        value.trim(),
        session?.accessToken as string
      )
      setValue("")
      onCreated?.()
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "خطا در ثبت نظر"
      )
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="flex items-start gap-3">
      <span
        className={cn(
          "flex size-10 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold ring-1",
          getAvatarTone(name)
        )}
        aria-hidden="true"
      >
        {getInitials(name)}
      </span>
      <div className="min-w-0 flex-1">
        <Textarea
          placeholder="دیدگاه خود را بنویسید..."
          value={value}
          onChange={(event) => setValue(event.target.value)}
          className="min-h-[92px] resize-none rounded-xl border-neutral-200 bg-white text-[13px] leading-6 shadow-sm placeholder:text-neutral-400 focus-visible:border-primary/40 focus-visible:ring-primary/20"
        />
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
          <span className="text-[10px] text-neutral-400">
            نظر شما پس از تایید مدیر نمایش داده میشود.
          </span>
          <Button
            size="sm"
            disabled={saving || value.trim().length === 0}
            onClick={handleSave}
            className="h-9 rounded-full bg-primary px-5 text-[11px] font-bold text-white hover:bg-primary-700 disabled:opacity-50"
          >
            {saving ? (
              <Loader2 className="size-3.5 animate-spin" />
            ) : (
              <Send className="size-3.5" />
            )}
            {saving ? "در حال ذخیره..." : "ثبت نظر"}
          </Button>
        </div>
      </div>
    </div>
  )
}
