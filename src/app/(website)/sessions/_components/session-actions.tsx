"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useSession } from "next-auth/react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { registerSession, cancelSessionRegistration } from "@/lib/api/community"
import type { OnlineSession } from "@/types/community"

interface SessionActionsProps {
  session: OnlineSession
}

export default function SessionActions({ session }: SessionActionsProps) {
  const { data: sessionData } = useSession()
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const accessToken = sessionData?.accessToken as string | undefined
  const isRegistered = session.is_registered

  const handleRegister = async () => {
    if (!accessToken) {
      toast.error("لطفاً ابتدا وارد حساب کاربری خود شوید")
      router.push("/login")
      return
    }
    setLoading(true)
    try {
      await registerSession(session.id, accessToken)
      toast.success("ثبت‌نام شما با موفقیت انجام شد")
      router.refresh()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "خطا در ثبت‌نام")
    } finally {
      setLoading(false)
    }
  }

  const handleCancel = async () => {
    if (!accessToken) return
    setLoading(true)
    try {
      await cancelSessionRegistration(session.id, accessToken)
      toast.success("ثبت‌نام شما لغو شد")
      router.refresh()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "خطا در لغو ثبت‌نام")
    } finally {
      setLoading(false)
    }
  }

  if (isRegistered) {
    return (
      <div className="flex items-center gap-2">
        <span className="rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
          ثبت‌نام شده‌اید
        </span>
        <Button
          variant="outline"
          size="sm"
          onClick={handleCancel}
          disabled={loading}
          className="rounded-xl text-xs"
        >
          لغو ثبت‌نام
        </Button>
      </div>
    )
  }

  return (
    <Button
      onClick={handleRegister}
      disabled={loading || session.is_full}
      className="h-9 rounded-xl bg-secondary px-4 text-xs font-bold text-neutral-900 hover:bg-secondary-700"
    >
      {session.is_full ? "ظرفیت تکمیل شده" : loading ? "در حال ثبت‌نام..." : "ثبت‌نام رایگان"}
    </Button>
  )
}
