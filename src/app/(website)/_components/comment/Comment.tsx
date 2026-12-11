import { cn } from "@/lib/utils"
import { CommentDto, CommentStatus } from "@/types/comment"
import {
  formatCommentDate,
  getAvatarTone,
  getInitials,
} from "@/components/comment/utils"

type CommentProps = {
  comment: CommentDto
  className?: string
  children?: React.ReactNode
}

function Avatar({ name, small = false }: { name?: string; small?: boolean }) {
  return (
    <span
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full font-extrabold ring-1",
        small ? "size-8 text-[10px]" : "size-10 text-[11px]",
        getAvatarTone(name)
      )}
      aria-hidden="true"
    >
      {getInitials(name)}
    </span>
  )
}

export default function Comment({ comment, className, children }: CommentProps) {
  const statusMessage = (() => {
    if (comment.status === CommentStatus.PENDING)
      return "نظر شما در انتظار تایید مدیران است"
    if (comment.status === CommentStatus.REJECTED)
      return "نظر شما توسط ادمین رد شد"
    return ""
  })()

  const name = comment.user_full_name || "کاربر ناشناس"

  return (
    <article
      className={cn(
        "rounded-2xl border border-neutral-200/80 bg-white p-4 shadow-[0_18px_44px_-40px_rgba(15,23,42,0.45)] transition-all duration-300",
        "hover:border-primary/25 hover:shadow-[0_24px_56px_-42px_rgba(14,180,141,0.35)]",
        className
      )}
      dir="rtl"
    >
      <div className="flex items-start gap-3">
        <Avatar name={name} />

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
            <h3 className="truncate text-[13px] font-extrabold text-neutral-900 sm:text-sm">
              {name}
            </h3>
            <time className="shrink-0 text-[10px] font-medium text-neutral-400 sm:text-[11px]">
              {formatCommentDate(comment.created_at)}
            </time>
          </div>

          <p className="mt-2 whitespace-pre-line text-[13px] leading-7 text-neutral-600">
            {comment.content}
          </p>

          {statusMessage && (
            <div
              className={cn(
                "mt-3 inline-flex max-w-full items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[10px] font-semibold leading-5",
                comment.status === CommentStatus.REJECTED
                  ? "bg-red-50 text-red-600"
                  : "bg-amber-50 text-amber-700"
              )}
            >
              <span className="size-1.5 shrink-0 rounded-full bg-current" />
              <span>{statusMessage}</span>
            </div>
          )}
        </div>
      </div>

      {comment.answer && (
        <div className="mt-3 rounded-xl border border-primary/15 bg-primary/[0.04] p-3">
          <div className="flex items-start gap-2.5">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[10px] font-extrabold text-primary">
              پ
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-extrabold text-primary">
                  پاسخ ادمین
                </span>
                {comment.updated_at && (
                  <span className="text-[10px] text-neutral-400">
                    {formatCommentDate(comment.updated_at)}
                  </span>
                )}
              </div>
              <p className="mt-1 whitespace-pre-line text-[12px] leading-6 text-neutral-600">
                {comment.answer}
              </p>
            </div>
          </div>
        </div>
      )}

      {children && (
        <div className="mt-3 border-t border-neutral-100 pt-3">{children}</div>
      )}
    </article>
  )
}
