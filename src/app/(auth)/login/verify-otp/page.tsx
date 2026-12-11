import React from "react"
import { redirect } from "next/navigation"
import { toPersianDigits } from "@/components/ui/input"
import OtpForm from "../../_components/otp-form"
import { auth } from "@/auth"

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
    <div
      className="w-full max-w-sm sm:max-w-md md:max-w-lg 
        bg-white rounded-xl px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 
        py-6 sm:py-8 md:py-10 lg:py-12  
        shadow-xs leading-10 flex flex-col
        mx-auto"
    >
      <h1 className="text-lg sm:text-xl md:text-2xl font-bold mb-2 sm:mb-3 md:mb-4">
        ورود به حساب کاربری
      </h1>
      <p className="text-sm sm:text-base md:text-lg text-neutral-600 mb-4 sm:mb-6 md:mb-8">
        کد {toPersianDigits("4")} رقمی که به شماره{" "}
        {toPersianDigits(("98" + phone_number) as string)}+ ارسال شده را وارد
        کنید.
      </p>

      <OtpForm />
    </div>
  )
}
