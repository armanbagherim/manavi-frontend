import React from "react"
import { redirect } from "next/navigation"
import { toPersianDigits } from "@/components/ui/input"
import OtpForm from "../../_components/otp-form"
import { auth } from "@/auth"
import { ArrowLeft, HeartHandshake, ShieldCheck } from "lucide-react"

export default async function VerifyOtpPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const session = await auth()
  const params = await searchParams
  const getSafeCallbackUrl = (raw?: string | string[]): string | null => {
    const value = Array.isArray(raw) ? raw[0] : raw
    if (!value) return null
    if (value.startsWith("/") && !value.startsWith("//")) return value
    return null
  }
  const safeCallback = getSafeCallbackUrl(params?.callbackUrl)
  if (session?.user) {
    redirect(safeCallback || "/")
  }
  const phone_number = params?.phone_number as string | undefined
  if (!phone_number) redirect(safeCallback ? `/login?callbackUrl=${encodeURIComponent(safeCallback)}` : "/login")
  return (
    <div className="mx-auto w-full max-w-xl rounded-[32px] border border-white/70 bg-white px-6 py-9 shadow-[0_32px_100px_-45px_rgba(15,52,48,0.35)] sm:px-12 sm:py-12">
      <span className="flex size-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-800">
        <HeartHandshake className="size-6" />
      </span>
      <span className="mt-7 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-[11px] font-bold text-emerald-800">
        <ShieldCheck className="size-3.5" />
        تأیید هویت امن
      </span>
      <h1 className="mt-4 text-2xl font-black tracking-tight text-neutral-900 sm:text-3xl">
        کد ورود را وارد کنید
      </h1>
      <p className="mt-2 text-sm leading-7 text-neutral-500">
        کد {toPersianDigits("4")} رقمی ارسال‌شده به شماره{" "}
        <span dir="ltr" className="font-bold text-neutral-700">
          +{toPersianDigits(("98" + phone_number) as string)}
        </span>{" "}
        را وارد کنید.
      </p>
      <div className="mt-8">
        <OtpForm />
      </div>
      <p className="mt-7 flex items-center justify-center gap-1.5 text-[11px] text-neutral-400">
        <ArrowLeft className="size-3.5" />
        کد را دریافت نکردید؟ پس از پایان زمان، ارسال مجدد را بزنید.
      </p>
    </div>
  )
}
