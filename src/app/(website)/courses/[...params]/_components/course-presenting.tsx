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
  has_presenting?: boolean
  schedule_text?: string | null
}

export default function CoursePresenting({
  id,
  presenting_text,
  presenting_url,
  has_presenting = false,
  schedule_text,
}: CoursePresentingProps) {
  const { status } = useSession()
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  // Return null if both presenting_text and presenting_url are empty/null
  if (!has_presenting && !presenting_text && !presenting_url) {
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
      className="relative mb-8 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 lg:p-8"
      style={{ scrollMarginTop: '112px' }}
    >
      <div className="relative">
        <div className="flex items-center justify-between gap-3 mb-4">
          <h2 className="text-xl lg:text-2xl font-bold text-emerald-950">
            ورود به جلسه آنلاین
          </h2>
        </div>
        {schedule_text && <p className="mb-4 text-base font-semibold leading-8 text-emerald-900">{schedule_text}</p>}

        {/* Presenting Text */}
        {presenting_text && (
          <div
            className="prose prose-sm max-w-none text-sm leading-relaxed text-neutral-600/80"
            dangerouslySetInnerHTML={{ __html: presenting_text }}
          />
        )}


        <div className="flex flex-col items-start justify-between gap-3 border-t border-neutral-100 pt-4 sm:flex-row sm:items-center">
          <span className="text-emerald-950 font-medium text-base">
            برای شرکت در گفت‌وگو، از این دکمه وارد جلسه شوید.
          </span>
          <Button
            onClick={handleOpenPresenting}
            disabled={status === "loading"}
            variant="default"
            className="h-14 w-full shrink-0 gap-3 rounded-lg bg-emerald-900 px-8 text-base font-bold text-white hover:bg-emerald-950 focus-visible:ring-emerald-900 sm:w-auto"
          >
            <span>ورود به جلسه آنلاین</span>
            <ChevronLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
          </Button>
        </div>
      </div>
    </section>
  )
}
