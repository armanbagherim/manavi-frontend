"use client"

import { publicName } from "@/lib/public-name"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useSession } from "next-auth/react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { WaveformAudioPlayer } from "@/components/media"
import {
  createGratitudeReply,
  fetchGratitudePostsPage,
  fetchGratitudeReplies,
  reactToGratitudePost,
  repostGratitudePost,
} from "@/lib/api/community"
import type {
  GratitudeCategory,
  GratitudePost,
  GratitudeReaction,
  GratitudeReply,
  PaginatedResponse,
} from "@/types/community"
import {
  ArrowDown,
  AudioLines,
  CalendarDays,
  ChevronDown,
  Heart,
  Loader2,
  MessagesSquare,
  Repeat2,
  Send,
  Sparkles,
  ThumbsDown,
  UserRound,
  WifiOff,
} from "lucide-react"
import GratitudeForm from "./gratitude-form"
import { cn } from "@/lib/utils"
import { MasonryNote } from "@/components/shared/gratitude-wall-layout"
import { wallTexture } from "@/components/shared/gratitude-wall-style"

const PAGE_SIZE = 12

const CATEGORY_FILTERS: { value: GratitudeCategory | "all"; label: string }[] = [
  { value: "all", label: "همه" },
  { value: "general", label: "عمومی" },
  { value: "family", label: "خانواده" },
  { value: "work", label: "کار" },
  { value: "health", label: "سلامت" },
  { value: "spiritual", label: "معنوی" },
  { value: "other", label: "سایر" },
]

const CATEGORY_LABELS: Record<string, string> = Object.fromEntries(
  CATEGORY_FILTERS.map((item) => [item.value, item.label])
)

function formatDate(dateStr: string) {
  try {
    return new Date(dateStr).toLocaleDateString("fa-IR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  } catch {
    return dateStr
  }
}

function PersianNumber({ value }: { value: number }) {
  return <>{value.toLocaleString("fa-IR")}</>
}

function ReplySection({
  post,
  accessToken,
  onReplyAdded,
}: {
  post: GratitudePost
  accessToken?: string
  onReplyAdded: () => void
}) {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [replies, setReplies] = useState<GratitudeReply[]>([])
  const [loading, setLoading] = useState(false)
  const [content, setContent] = useState("")
  const [submitting, setSubmitting] = useState(false)

  const toggle = async () => {
    if (open) {
      setOpen(false)
      return
    }
    setOpen(true)
    if (replies.length) return
    setLoading(true)
    try {
      setReplies(await fetchGratitudeReplies(post.id, accessToken))
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "خطا در بارگذاری پاسخ‌ها")
    } finally {
      setLoading(false)
    }
  }

  const submit = async () => {
    if (!content.trim()) {
      toast.error("لطفاً متن پاسخ را وارد کنید")
      return
    }
    if (!accessToken) {
      toast.error("لطفاً ابتدا وارد حساب کاربری خود شوید")
      router.push("/login")
      return
    }
    setSubmitting(true)
    try {
      const reply = await createGratitudeReply(post.id, content.trim(), accessToken)
      setReplies((prev) => [...prev, reply])
      setContent("")
      onReplyAdded()
      toast.success("پاسخ شما ثبت شد و پس از تایید نمایش داده می‌شود")
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "خطا در ارسال پاسخ")
    } finally {
      setSubmitting(false)
    }
  }

  const replyCount = post.replies_count ?? 0

  return (
    <div className="pt-1">
      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-1 text-xs font-bold text-neutral-500 transition hover:text-primary-800"
      >
        <MessagesSquare className="size-4" />
        {open ? "بستن پاسخ‌ها" : "پاسخ‌ها"}
        <span className="rounded-full bg-neutral-100 px-1.5 py-0.5 text-[10px] font-bold text-neutral-500">
          <PersianNumber value={replyCount} />
        </span>
      </button>

      {open && (
        <div className="mt-3 flex flex-col gap-3">
          {loading ? (
            <div className="flex items-center justify-center gap-2 py-4 text-xs text-neutral-400">
              <Loader2 className="size-4 animate-spin" />
              در حال بارگذاری پاسخ‌ها...
            </div>
          ) : replies.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-neutral-200 bg-neutral-50/70 px-4 py-3 text-center text-xs leading-6 text-neutral-400">
              هنوز پاسخی ثبت نشده است. اولین نفر باشید.
            </p>
          ) : (
            <ul className="flex flex-col gap-2">
              {replies.map((reply) => (
                <li
                  key={reply.id}
                  className="flex gap-2.5 rounded-2xl bg-neutral-50/80 px-3 py-2.5"
                >
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-white text-[11px] font-extrabold text-primary-800 shadow-sm">
                    {publicName(reply.user_name).charAt(0) || "ش"}
                  </span>
                  <div className="flex min-w-0 flex-col gap-0.5">
                    <div className="flex flex-wrap items-baseline gap-x-2">
                      <span className="text-[11px] font-extrabold text-neutral-800">
                        {publicName(reply.user_name)}
                      </span>
                      {reply.created_at && (
                        <span className="text-[10px] text-neutral-400">
                          {formatDate(reply.created_at)}
                        </span>
                      )}
                    </div>
                    <p className="whitespace-pre-wrap text-xs leading-6 text-neutral-600">
                      {reply.content}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}

          <div className="flex flex-col gap-2">
            <Textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="پاسخ مهربان خود را بنویسید..."
              className="min-h-[74px] resize-none rounded-2xl border-neutral-200 bg-white px-3 py-2 text-xs leading-6 focus-visible:border-primary focus-visible:ring-primary/15"
              maxLength={1000}
            />
            <Button
              size="sm"
              onClick={submit}
              disabled={submitting}
              className="h-9 w-fit rounded-xl bg-primary px-4 text-[11px] font-bold text-white hover:bg-primary/90"
            >
              <Send className="size-3.5" />
              {submitting ? "در حال ارسال..." : "ارسال پاسخ"}
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}

function GratitudeCard({
  post,
  accessToken,
  onUpdate,
}: {
  post: GratitudePost
  accessToken?: string
  onUpdate: (id: number, patch: Partial<GratitudePost>) => void
}) {
  const router = useRouter()

  const requireAuth = () => {
    if (!accessToken) {
      toast.error("لطفاً ابتدا وارد حساب کاربری خود شوید")
      router.push("/login")
      return false
    }
    return true
  }

  const handleReact = async (reaction: Exclude<GratitudeReaction, "none">) => {
    if (!requireAuth() || !accessToken) return
    const nextReaction: GratitudeReaction =
      post.my_reaction === reaction ? "none" : reaction
    try {
      const result = await reactToGratitudePost(post.id, nextReaction, accessToken)
      onUpdate(post.id, {
        likes_count: result.likes_count,
        dislikes_count: result.dislikes_count,
        my_reaction: result.my_reaction,
      })
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "خطا در ثبت واکنش")
    }
  }

  const handleRepost = async () => {
    if (!requireAuth() || !accessToken) return
    try {
      const result = await repostGratitudePost(post.id, accessToken)
      onUpdate(post.id, { reposts_count: result.reposts_count })
      toast.success(result.reposted ? "پیام بازنشر شد" : "بازنشر لغو شد")
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "خطا در بازنشر پیام")
    }
  }

  const isLiked = post.my_reaction === "like"
  const isDisliked = post.my_reaction === "dislike"
  const authorName = publicName(post.user_name, "")
  const unknownAuthor = authorName === ""

  return (
    <article className={cn(
      "group relative flex min-w-0 flex-col gap-4 rounded-sm border border-[#d9cdb4]/70 px-5 pb-5 pt-8 shadow-[0_12px_24px_-10px_rgba(66,48,33,0.35)] transition-shadow duration-300 hover:shadow-[0_18px_35px_-12px_rgba(66,48,33,0.42)]",
      ["bg-[#fff9e9]", "bg-[#f5faf4]", "bg-[#fff5ef]", "bg-[#f7f6ed]"][post.id % 4]
    )}>
      <span aria-hidden="true" className="pointer-events-none absolute -top-2 left-1/2 h-6 w-20 -translate-x-1/2 rotate-[-3deg] border-x border-white/40 bg-[#e4d7b6]/75 shadow-sm" />
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary/15 to-secondary/20 text-sm font-extrabold text-primary-800">
            {post.is_anonymous || unknownAuthor ? (
              <UserRound className="size-5" />
            ) : (
              publicName(post.user_name).charAt(0)
            )}
          </div>
          <div className="flex min-w-0 flex-col gap-0.5">
            <span className="truncate text-sm font-extrabold text-neutral-900">
              {unknownAuthor ? "همراه طریق شکرگزاری" : authorName}
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] text-neutral-400">
              <CalendarDays className="size-3" />
              {formatDate(post.created_at)}
            </span>
          </div>
        </div>
        {post.category && (
          <span className="shrink-0 rounded-full border border-primary/15 bg-primary/5 px-2.5 py-1 text-[10px] font-bold text-primary-800">
            {CATEGORY_LABELS[post.category] || post.category}
          </span>
        )}
      </div>

      {post.text && (
        <p className="whitespace-pre-wrap break-words text-[15px] leading-8 text-[#51483c]">
          {post.text}
        </p>
      )}

      {post.audio_url && (
        <div className="flex flex-col gap-2 rounded-2xl border border-primary/10 bg-primary/[0.04] p-3">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-primary-800">
            <AudioLines className="size-3.5" />
            پیام صوتی
          </span>
          <WaveformAudioPlayer src={post.audio_url} compact />
        </div>
      )}

      <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-[#d9cdb4]/60 pt-3">
        <button
          type="button"
          onClick={() => handleReact("like")}
          aria-pressed={isLiked}
          aria-label="پسندیدن"
          className={`inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-xs font-bold transition ${
            isLiked
              ? "bg-primary/10 text-primary-800"
              : "bg-neutral-50 text-neutral-500 hover:bg-primary/5 hover:text-primary-800"
          }`}
        >
          <Heart className="size-4" fill={isLiked ? "currentColor" : "none"} />
          <PersianNumber value={post.likes_count ?? 0} />
        </button>

        <button
          type="button"
          onClick={() => handleReact("dislike")}
          aria-pressed={isDisliked}
          aria-label="نپسندیدن"
          className={`inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-xs font-bold transition ${
            isDisliked
              ? "bg-red-50 text-red-600"
              : "bg-neutral-50 text-neutral-500 hover:bg-red-50 hover:text-red-500"
          }`}
        >
          <ThumbsDown className="size-4" fill={isDisliked ? "currentColor" : "none"} />
          <PersianNumber value={post.dislikes_count ?? 0} />
        </button>

        <button
          type="button"
          onClick={handleRepost}
          aria-label="بازنشر"
          className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-neutral-50 px-3 text-xs font-bold text-neutral-500 transition hover:bg-secondary/15 hover:text-secondary-800"
        >
          <Repeat2 className="size-4" />
          <PersianNumber value={post.reposts_count ?? 0} />
        </button>
      </div>

      <ReplySection
        post={post}
        accessToken={accessToken}
        onReplyAdded={() => onUpdate(post.id, { replies_count: (post.replies_count ?? 0) + 1 })}
      />
    </article>
  )
}

function SkeletonCard() {
  return (
    <div className="flex flex-col gap-4 rounded-[28px] border border-neutral-200/70 bg-white p-5">
      <div className="flex items-center gap-2.5">
        <div className="size-10 animate-pulse rounded-full bg-neutral-100" />
        <div className="flex flex-col gap-2">
          <div className="h-3 w-24 animate-pulse rounded-full bg-neutral-100" />
          <div className="h-2.5 w-16 animate-pulse rounded-full bg-neutral-100" />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <div className="h-3 w-full animate-pulse rounded-full bg-neutral-100" />
        <div className="h-3 w-11/12 animate-pulse rounded-full bg-neutral-100" />
        <div className="h-3 w-2/3 animate-pulse rounded-full bg-neutral-100" />
      </div>
      <div className="mt-auto h-9 w-40 animate-pulse rounded-full bg-neutral-100" />
    </div>
  )
}

export default function GratitudeWallClient({
  initialPage,
  initialError = false,
}: {
  initialPage: PaginatedResponse<GratitudePost>
  initialError?: boolean
}) {
  const { data: sessionData } = useSession()
  const accessToken = sessionData?.accessToken as string | undefined
  const isAuthenticated = Boolean(sessionData?.user)

  const [posts, setPosts] = useState<GratitudePost[]>(initialPage.results)
  const [category, setCategory] = useState<GratitudeCategory | "all">("all")
  const [count, setCount] = useState(initialPage.count)
  const [hasMore, setHasMore] = useState(
    initialPage.next != null || initialPage.results.length < initialPage.count
  )
  const [loading, setLoading] = useState(false)
  const [loadingMore, setLoadingMore] = useState(false)
  const [error, setError] = useState(initialError)

  const applyPage = (page: PaginatedResponse<GratitudePost>) => {
    setPosts(page.results)
    setCount(page.count)
    setHasMore(page.next != null || page.results.length < page.count)
  }

  const loadCategory = async (nextCategory: GratitudeCategory | "all") => {
    setCategory(nextCategory)
    setLoading(true)
    setError(false)
    try {
      const page = await fetchGratitudePostsPage(
        { category: nextCategory, limit: PAGE_SIZE, offset: 0 },
        accessToken
      )
      applyPage(page)
    } catch {
      setError(true)
    } finally {
      setLoading(false)
    }
  }

  const loadMore = async () => {
    setLoadingMore(true)
    try {
      const page = await fetchGratitudePostsPage(
        { category, limit: PAGE_SIZE, offset: posts.length },
        accessToken
      )
      setPosts((prev) => {
        const seen = new Set(prev.map((item) => item.id))
        return [...prev, ...page.results.filter((item) => !seen.has(item.id))]
      })
      setCount(page.count)
      setHasMore(page.next != null || posts.length + page.results.length < page.count)
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "خطا در بارگذاری موارد بیشتر")
    } finally {
      setLoadingMore(false)
    }
  }

  const handleUpdate = (id: number, patch: Partial<GratitudePost>) => {
    setPosts((prev) => prev.map((item) => (item.id === id ? { ...item, ...patch } : item)))
  }

  return (
    <div className="flex flex-col gap-6">
      {isAuthenticated && <GratitudeForm onCreated={() => loadCategory(category)} />}

      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-neutral-900 px-3 py-1.5 text-[11px] font-bold text-white">
            <Sparkles className="size-3.5" />
            روایت‌های همراهان
          </span>
          <span className="ms-auto rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-[11px] font-bold text-neutral-500">
            <PersianNumber value={count} /> پیام
          </span>
        </div>

        <div
          className="-mx-1 flex snap-x snap-mandatory gap-2 overflow-x-auto px-1 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          aria-label="دسته‌بندی پیام‌ها"
        >
          {CATEGORY_FILTERS.map((filter) => {
            const active = category === filter.value
            return (
              <button
                key={filter.value}
                type="button"
                aria-pressed={active}
                onClick={() => loadCategory(filter.value)}
                className={`inline-flex min-h-11 shrink-0 snap-start items-center rounded-full border px-4 text-xs font-bold transition ${
                  active
                    ? "border-primary bg-primary text-white shadow-[0_10px_24px_-14px_rgba(14,180,141,0.8)]"
                    : "border-neutral-200 bg-white text-neutral-600 hover:border-primary/40 hover:text-primary-800"
                }`}
              >
                {filter.label}
              </button>
            )
          })}
        </div>
      </div>

      {loading ? (
        <div
          className="grid grid-cols-1 gap-4 md:grid-cols-2"
          aria-busy="true"
          aria-live="polite"
        >
          <span className="sr-only">در حال بارگذاری...</span>
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </div>
      ) : error ? (
        <div className="flex flex-col items-center gap-3 rounded-[28px] border border-dashed border-red-200 bg-red-50/40 px-6 py-12 text-center">
          <span className="flex size-12 items-center justify-center rounded-2xl bg-white text-red-400 shadow-sm">
            <WifiOff className="size-5" />
          </span>
          <div className="flex flex-col gap-1">
            <h3 className="text-sm font-extrabold text-neutral-900">
              ارتباط با دیوار شکرگزاری برقرار نشد
            </h3>
            <p className="text-xs leading-6 text-neutral-500">
              لطفاً اتصال خود را بررسی کنید و دوباره تلاش نمایید.
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => loadCategory(category)}
            className="mt-1 h-10 rounded-full border-primary/30 px-5 text-primary-800 hover:bg-primary/5"
          >
            تلاش مجدد
          </Button>
        </div>
      ) : posts.length === 0 ? (
        <div className="flex flex-col items-center gap-4 rounded-[28px] border border-dashed border-primary/25 bg-primary/[0.03] px-6 py-14 text-center">
          <span className="flex size-14 items-center justify-center rounded-2xl bg-white text-primary shadow-[0_18px_40px_-28px_rgba(14,180,141,0.8)]">
            <MessagesSquare className="size-6" />
          </span>
          <div className="flex max-w-sm flex-col gap-1.5">
            <h3 className="text-base font-extrabold text-neutral-900">
              {category === "all"
                ? "هنوز پیامی روی دیوار ثبت نشده است"
                : "در این دسته‌بندی پیامی ثبت نشده است"}
            </h3>
            <p className="text-xs leading-6 text-neutral-500 sm:text-sm">
              {category === "all"
                ? "اولین تجربه شکرگزاری خود را بنویسید و آغازگر این دیوار باشید."
                : "دسته دیگری را ببینید یا همه پیام‌ها را مرور کنید."}
            </p>
          </div>
          {category === "all" ? (
            isAuthenticated ? (
              <a
                href="#gratitude-form"
                className="inline-flex h-10 items-center gap-1.5 rounded-full bg-primary px-5 text-xs font-bold text-white transition hover:bg-primary/90"
              >
                <Sparkles className="size-4" />
                ثبت اولین پیام
              </a>
            ) : (
              <span className="rounded-full bg-white px-4 py-2 text-[11px] font-bold text-neutral-400">
                برای ثبت پیام وارد حساب کاربری شوید
              </span>
            )
          ) : (
            <Button
              variant="outline"
              size="sm"
              onClick={() => loadCategory("all")}
              className="h-10 rounded-full border-primary/30 px-5 text-primary-800 hover:bg-primary/5"
            >
              مشاهده همه پیام‌ها
            </Button>
          )}
        </div>
      ) : (
        <div
          className="relative overflow-hidden rounded-[28px] border border-[#cbbba5] bg-[#d9cbb8] px-5 py-8 shadow-[inset_0_2px_20px_rgba(90,66,46,0.12)] sm:px-8 sm:py-10"
          style={wallTexture}
          aria-label="پیام‌های دیوار به ترتیب جدیدترین"
        >
          <div className="grid auto-rows-[8px] grid-cols-1 items-start gap-x-7 gap-y-7 md:grid-cols-2 xl:grid-cols-3">
          {posts.map((post) => (
            <MasonryNote key={post.id} postId={post.id}>
              <GratitudeCard post={post} accessToken={accessToken} onUpdate={handleUpdate} />
            </MasonryNote>
          ))}
          </div>
        </div>
      )}

      {!loading && !error && hasMore && posts.length > 0 && (
        <div className="flex flex-col items-center gap-2 pt-1">
          <Button
            variant="outline"
            onClick={loadMore}
            disabled={loadingMore}
            className="h-11 rounded-full border-neutral-200 bg-white px-6 text-xs font-bold text-neutral-700 shadow-sm hover:border-primary/40 hover:text-primary-800"
          >
            {loadingMore ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                در حال بارگذاری...
              </>
            ) : (
              <>
                <ChevronDown className="size-4" />
                مشاهده پیام‌های بیشتر
              </>
            )}
          </Button>
          <span className="inline-flex items-center gap-1 text-[10px] text-neutral-400">
            <ArrowDown className="size-3" />
            نمایش <PersianNumber value={posts.length} /> پیام از{" "}
            <PersianNumber value={count} />
          </span>
        </div>
      )}
    </div>
  )
}
