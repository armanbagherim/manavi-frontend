"use client"

import React from "react"
import Link from "next/link"
import { useSession } from "next-auth/react"
import { toast } from "sonner"
import {
  Check,
  Copy,
  Heart,
  Loader2,
  MessageCircle,
  MoreHorizontal,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"
import Comment from "@/app/(website)/_components/comment/Comment"
import type { CommentDto, CommentReply } from "@/types/comment"
import {
  formatCommentDate,
  getAvatarTone,
  getInitials,
  toFaDigits,
} from "./utils"
import {
  createCommentReply,
  fetchCommentReplies,
  likeComment,
  unlikeComment,
} from "./api"

interface CommentWithActionsProps {
  comment: CommentDto
  className?: string
  loginHref: string
}

export default function CommentWithActions({
  comment,
  className,
  loginHref,
}: CommentWithActionsProps) {
  const { data: session, status } = useSession()
  const isAuthenticated = status === "authenticated" && !!session?.accessToken

  const [likesCount, setLikesCount] = React.useState(comment.likes_count ?? 0)
  const [isLiked, setIsLiked] = React.useState(comment.is_liked ?? false)
  const [likeBusy, setLikeBusy] = React.useState(false)

  const [replies, setReplies] = React.useState<CommentReply[]>([])
  const [repliesLoading, setRepliesLoading] = React.useState(true)
  const [replyOpen, setReplyOpen] = React.useState(false)
  const [replyText, setReplyText] = React.useState("")
  const [replyBusy, setReplyBusy] = React.useState(false)
  const [menuOpen, setMenuOpen] = React.useState(false)
  const [copied, setCopied] = React.useState(false)

  React.useEffect(() => {
    let cancelled = false
    setRepliesLoading(true)
    fetchCommentReplies(String(comment.id), session?.accessToken)
      .then((items) => {
        if (!cancelled) setReplies(items)
      })
      .catch(() => {
        if (!cancelled) setReplies([])
      })
      .finally(() => {
        if (!cancelled) setRepliesLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [comment.id, session?.accessToken])

  const requireAuth = () => {
    if (isAuthenticated) return true
    toast.error("لطفاً ابتدا وارد حساب کاربری خود شوید")
    return false
  }

  const handleLikeToggle = async () => {
    if (!requireAuth() || !session?.accessToken || likeBusy) return
    setLikeBusy(true)
    try {
      const result = isLiked
        ? await unlikeComment(String(comment.id), session.accessToken)
        : await likeComment(String(comment.id), session.accessToken)
      setLikesCount(result.likes_count ?? 0)
      setIsLiked(Boolean(result.is_liked))
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "خطا در بروزرسانی پسندیدن"
      )
    } finally {
      setLikeBusy(false)
    }
  }

  const handleSubmitReply = async () => {
    const content = replyText.trim()
    if (!content || !requireAuth() || !session?.accessToken) return
    setReplyBusy(true)
    try {
      const created = await createCommentReply(
        String(comment.id),
        content,
        session.accessToken
      )
      setReplies((previous) => [...previous, created])
      setReplyText("")
      setReplyOpen(false)
      toast.success("پاسخ شما ثبت شد و پس از تایید نمایش داده خواهد شد")
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "خطا در ارسال پاسخ"
      )
    } finally {
      setReplyBusy(false)
    }
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(comment.content)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      toast.error("کپی متن امکانپذیر نبود")
    }
    setMenuOpen(false)
  }

  return (
    <Comment comment={comment} className={className}>
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={handleLikeToggle}
          disabled={likeBusy}
          className={cn(
            "inline-flex h-9 items-center gap-1.5 rounded-full border px-3 text-[11px] font-bold transition-colors disabled:opacity-50",
            isLiked
              ? "border-primary/25 bg-primary/10 text-primary"
              : "border-neutral-200 bg-white text-neutral-500 hover:border-primary/30 hover:bg-primary/5 hover:text-primary"
          )}
          aria-label={isLiked ? "لغو پسندیدن نظر" : "پسندیدن نظر"}
        >
          {likeBusy ? (
            <Loader2 className="size-3.5 animate-spin" />
          ) : (
            <Heart
              className={cn("size-3.5", isLiked && "fill-current")}
              strokeWidth={1.9}
            />
          )}
          {toFaDigits(likesCount)}
        </button>

        <button
          type="button"
          onClick={() => setReplyOpen((open) => !open)}
          className={cn(
            "inline-flex h-9 items-center gap-1.5 rounded-full border px-3 text-[11px] font-bold transition-colors",
            replyOpen
              ? "border-primary/25 bg-primary/10 text-primary"
              : "border-neutral-200 bg-white text-neutral-500 hover:border-primary/30 hover:bg-primary/5 hover:text-primary"
          )}
          aria-label="پاسخ به نظر"
        >
          <MessageCircle className="size-3.5" strokeWidth={1.9} />
          پاسخ
        </button>

        <div className="relative">
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="گزینههای بیشتر"
            aria-expanded={menuOpen}
            className="inline-flex size-9 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-400 transition-colors hover:border-primary/30 hover:text-primary"
          >
            <MoreHorizontal className="size-4" />
          </button>
          {menuOpen && (
            <div className="absolute end-0 top-full z-20 mt-1.5 w-40 overflow-hidden rounded-xl border border-neutral-200 bg-white p-1 shadow-[0_18px_40px_-28px_rgba(15,23,42,0.5)]">
              <button
                type="button"
                onClick={handleCopy}
                className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-start text-[11px] font-semibold text-neutral-600 transition-colors hover:bg-primary/5 hover:text-primary"
              >
                {copied ? (
                  <Check className="size-3.5" />
                ) : (
                  <Copy className="size-3.5" />
                )}
                {copied ? "کپی شد" : "کپی متن"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false)
                  setReplyOpen(true)
                }}
                className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-start text-[11px] font-semibold text-neutral-600 transition-colors hover:bg-primary/5 hover:text-primary"
              >
                <MessageCircle className="size-3.5" />
                پاسخ به نظر
              </button>
            </div>
          )}
        </div>

        {!isAuthenticated && (
          <Link
            href={loginHref}
            className="text-[10px] font-semibold text-primary underline-offset-2 hover:underline"
          >
            برای پسندیدن و پاسخ وارد شوید
          </Link>
        )}
      </div>

      {repliesLoading ? (
        <div className="mr-2 mt-3 flex items-center gap-2 text-[10px] text-neutral-400">
          <Loader2 className="size-3 animate-spin" />
          در حال بارگذاری پاسخها...
        </div>
      ) : replies.length > 0 ? (
        <div className="mr-2 mt-3 space-y-2 border-r-2 border-primary/15 pr-3">
          {replies.map((reply) => {
            const replyName = reply.user_name || "کاربر ناشناس"
            return (
              <div
                key={reply.id}
                className="rounded-xl border border-neutral-100 bg-neutral-50/70 p-3"
              >
                <div className="flex items-start gap-2.5">
                  <span
                    className={cn(
                      "flex size-7 shrink-0 items-center justify-center rounded-full text-[9px] font-extrabold ring-1",
                      getAvatarTone(replyName)
                    )}
                  >
                    {getInitials(replyName)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="truncate text-[11px] font-extrabold text-neutral-800">
                        {replyName}
                      </span>
                      <span className="text-[10px] text-neutral-400">
                        {formatCommentDate(reply.created_at)}
                      </span>
                    </div>
                    <p className="mt-1 whitespace-pre-line text-[12px] leading-6 text-neutral-600">
                      {reply.content}
                    </p>
                    {!reply.is_approved && (
                      <span className="mt-1.5 inline-block rounded-md bg-amber-50 px-2 py-0.5 text-[9px] font-semibold text-amber-700">
                        در انتظار تایید مدیر
                      </span>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      ) : null}

      {replyOpen &&
        (isAuthenticated ? (
          <div className="mr-2 mt-3 rounded-xl border border-neutral-200 bg-neutral-50/60 p-3">
            <Textarea
              placeholder="پاسخ خود را بنویسید..."
              value={replyText}
              onChange={(event) => setReplyText(event.target.value)}
              className="min-h-[76px] bg-white"
            />
            <div className="mt-2 flex items-center gap-2">
              <Button
                type="button"
                size="sm"
                disabled={replyBusy || replyText.trim().length === 0}
                onClick={handleSubmitReply}
                className="h-9 rounded-full bg-primary px-4 text-[11px] font-bold text-white hover:bg-primary-700"
              >
                {replyBusy ? "در حال ارسال..." : "ارسال پاسخ"}
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => setReplyOpen(false)}
                className="h-9 rounded-full px-4 text-[11px]"
              >
                انصراف
              </Button>
            </div>
          </div>
        ) : (
          <div className="mr-2 mt-3 text-[11px] text-neutral-600">
            برای پاسخ دادن{" "}
            <Link href={loginHref} className="font-bold text-primary underline">
              وارد حساب کاربری شوید
            </Link>
          </div>
        ))}
    </Comment>
  )
}
