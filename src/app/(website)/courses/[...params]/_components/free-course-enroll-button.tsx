"use client"

import { useState } from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useSession } from "next-auth/react"
import { useQueryClient } from "@tanstack/react-query"
import { Loader2, Sparkles } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"

export default function FreeCourseEnrollButton({ courseId }: { courseId: number }) {
  const { data: session, status } = useSession()
  const queryClient = useQueryClient()
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [isEnrolling, setIsEnrolling] = useState(false)

  const enroll = async () => {
    if (status !== "authenticated") {
      const query = searchParams.toString()
      const returnTo = query ? `${pathname}?${query}` : pathname
      router.push(`/login?callbackUrl=${encodeURIComponent(returnTo)}`)
      return
    }

    if (!session.accessToken) {
      toast.error("برای ثبت‌نام، دوباره وارد حساب کاربری شوید")
      return
    }

    setIsEnrolling(true)
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_V1}/courses/${courseId}/enroll/`,
        {
          method: "POST",
          headers: { Authorization: `Bearer ${session.accessToken}` },
        }
      )
      if (!response.ok) {
        const error = await response.json().catch(() => null)
        throw new Error(error?.detail || "ثبت‌نام در دوره انجام نشد")
      }

      await queryClient.invalidateQueries({ queryKey: ["basket"] })
      toast.success("ثبت‌نام رایگان انجام شد")
      router.refresh()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "ثبت‌نام در دوره انجام نشد")
    } finally {
      setIsEnrolling(false)
    }
  }

  return (
    <Button
      type="button"
      onClick={enroll}
      disabled={status === "loading" || isEnrolling}
      className="h-12 w-full shrink-0 rounded-full bg-primary px-5 font-extrabold text-white hover:bg-primary/90 sm:w-auto sm:min-w-[230px]"
    >
      {isEnrolling ? <Loader2 className="ml-2 size-4 animate-spin" /> : <Sparkles className="ml-2 size-4" />}
      {isEnrolling ? "در حال ثبت‌نام..." : status === "authenticated" ? "ثبت‌نام رایگان" : "ورود و ثبت‌نام رایگان"}
    </Button>
  )
}
