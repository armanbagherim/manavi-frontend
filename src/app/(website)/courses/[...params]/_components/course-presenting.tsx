"use client"

import { ChevronLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useSession } from "next-auth/react"
import routes from '@/constants/routes'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { toast } from "sonner"

interface CoursePresentingProps {
  id?: string
  presenting_text: string
  presenting_url: string
}

export default function CoursePresenting({
  id,
  presenting_text,
  presenting_url,
}: CoursePresentingProps) {
  const { status } = useSession()
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  // Return null if both presenting_text and presenting_url are empty/null
  if (!presenting_text && !presenting_url) {
    return null
  }

  const handleOpenPresenting = () => {
    if (status !== 'authenticated') {
      toast.error('برای حضور در جلسه باید ابتدا وارد حساب کاربری خود شوید')
      const query = searchParams?.toString()
      const currentPath = query ? `${pathname}?${query}` : pathname
      router.push(`${routes.login}?callbackUrl=${encodeURIComponent(currentPath)}`)
      return
    }

    // user has not purchased the course
    if (!presenting_url) {
      toast.error("برای مشاهده لینک جلسه باید دوره را خریداری کنید")
      return
    }

    window.open(presenting_url, "_blank", "noopener,noreferrer")
  }

  return (
    <section
      id={id}
      className="relative rounded-3xl border border-primary/15 bg-gradient-to-br from-white via-white to-primary/5 shadow-[0_24px_70px_-40px_rgba(14,180,141,0.45)] p-6 mb-8 lg:p-9"
      style={{ scrollMarginTop: '112px' }}
    >
      <div className="absolute -top-10 -right-6 size-48 rounded-full bg-primary/10 blur-3xl" />
      <div className="relative pt-4 pb-6">
        <div className="flex items-center justify-between gap-3 mb-4">
          <h3 className="text-xl lg:text-2xl font-bold text-neutral-900">
            در حال برگزاری...
          </h3>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-bold text-primary">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-primary" />
            </span>
            اکنون
          </span>
        </div>

        {/* Presenting Text */}
        {presenting_text && (
          <div
            className="prose prose-sm max-w-none text-sm leading-relaxed text-neutral-600/80"
            dangerouslySetInnerHTML={{ __html: presenting_text }}
          />
        )}


        <div className="flex flex-col items-start justify-between gap-3 border-t border-neutral-100 pt-4 sm:flex-row sm:items-center">
          <span className="text-[#1A1A1A] font-medium text-base">
            برای حضور در جلسه کلیک کنید...
          </span>
          <Button
            onClick={handleOpenPresenting}
            variant="default"
            className="group relative h-10 w-full shrink-0 gap-2 rounded-full bg-gradient-to-l from-primary via-primary to-primary/85 px-6 text-sm font-extrabold text-white shadow-[0_18px_38px_-16px_rgba(14,180,141,0.85)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_45px_-16px_rgba(14,180,141,0.9)] active:translate-y-0 active:shadow-[0_12px_28px_-14px_rgba(14,180,141,0.85)] disabled:translate-y-0 disabled:opacity-60 sm:w-auto"
          >
            <span>حضور در جلسه</span>
            <ChevronLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
          </Button>
        </div>
      </div>
    </section>
  )
}