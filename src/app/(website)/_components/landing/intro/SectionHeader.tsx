import Link from "next/link"
import { ChevronLeft, type LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface SectionHeaderProps {
  icon?: LucideIcon
  eyebrow?: string
  title: string
  description?: string
  href?: string
  ctaLabel?: string
  className?: string
}

/**
 * Shared section header pattern used by the highlighted landing sections:
 * eyebrow pill -> bold title -> muted description -> optional arrow CTA.
 */
export function SectionHeader({
  icon: Icon,
  eyebrow,
  title,
  description,
  href,
  ctaLabel,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-8",
        className
      )}
    >
      <div className="flex min-w-0 flex-col gap-3">
        {eyebrow && <span className="inline-flex w-fit items-center gap-2 text-xs font-semibold text-emerald-900">
          {Icon && <Icon className="size-3.5" aria-hidden="true" />}
          {eyebrow}
        </span>}
        <h2 className="text-2xl font-bold leading-relaxed text-neutral-900 sm:text-3xl">
          {title}
        </h2>
        {description ? (
          <p className="max-w-2xl text-sm leading-7 text-neutral-500 sm:text-base">
            {description}
          </p>
        ) : null}
      </div>

      {href && ctaLabel ? (
        <Link
          href={href}
          className="group inline-flex h-11 w-fit shrink-0 items-center gap-1.5 self-start rounded-full border border-neutral-200 bg-white px-5 text-sm font-bold text-neutral-700 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:gap-2.5 hover:border-primary/30 hover:text-primary hover:shadow-[0_18px_40px_-24px_rgba(14,180,141,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 motion-reduce:hover:translate-y-0 sm:self-auto"
        >
          {ctaLabel}
          <ChevronLeft className="size-4" aria-hidden="true" />
        </Link>
      ) : null}
    </div>
  )
}

interface SectionEmptyStateProps {
  icon: LucideIcon
  title: string
  description: string
  href?: string
  ctaLabel?: string
  className?: string
}

export function SectionEmptyState({
  icon: Icon,
  title,
  description,
  href,
  ctaLabel,
  className,
}: SectionEmptyStateProps) {
  return (
    <div
      className={cn(
        "relative flex flex-col items-center gap-4 overflow-hidden rounded-3xl border border-dashed border-neutral-200 bg-gradient-to-br from-white via-white to-primary/5 px-6 py-12 text-center",
        className
      )}
    >
      <span
        className="pointer-events-none absolute -top-12 left-1/2 z-0 size-40 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl"
        aria-hidden="true"
      />
      <span className="relative flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/10">
        <Icon className="size-6" aria-hidden="true" />
      </span>
      <div className="relative flex max-w-md flex-col gap-1.5">
        <h3 className="text-base font-bold text-neutral-900">{title}</h3>
        <p className="text-sm leading-7 text-neutral-500">{description}</p>
      </div>
      {href && ctaLabel ? (
        <Link
          href={href}
          className="group relative inline-flex h-10 items-center gap-1.5 rounded-full bg-primary px-5 text-xs font-bold text-white transition-all duration-300 hover:gap-2.5 hover:bg-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:ring-offset-2"
        >
          {ctaLabel}
          <ChevronLeft className="size-4" aria-hidden="true" />
        </Link>
      ) : null}
    </div>
  )
}
