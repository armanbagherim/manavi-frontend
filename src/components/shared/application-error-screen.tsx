"use client"

import { useEffect } from "react"
import Link from "next/link"
import { AlertTriangle, Home, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ApplicationErrorScreen({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error("Application error:", error)
  }, [error])

  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-[#f7f5ef] px-4 py-12" dir="rtl">
      <section className="w-full max-w-lg rounded-3xl border border-[#e5eae7] bg-white p-8 text-center shadow-[0_24px_70px_-40px_rgba(6,78,59,0.35)] sm:p-10">
        <div className="mx-auto mb-6 flex size-16 items-center justify-center rounded-2xl bg-[#064e3b]/10 text-[#064e3b]">
          <AlertTriangle className="size-8" aria-hidden="true" />
        </div>
        <p className="mb-2 text-sm font-bold text-[#059669]">طریق شکرگزاری</p>
        <h1 className="text-2xl font-extrabold text-[#172d26] sm:text-3xl">مشکلی پیش آمده</h1>
        <p className="mt-3 leading-7 text-[#66756f]">
          بارگذاری این صفحه با مشکل روبه‌رو شد. دوباره تلاش کنید؛ اگر مشکل ادامه داشت، کمی بعد برگردید.
        </p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Button onClick={reset} className="h-11 rounded-xl bg-[#064e3b] px-5 font-bold hover:bg-[#043d2e]">
            <RefreshCw className="ml-2 size-4" />
            تلاش دوباره
          </Button>
          <Button asChild variant="outline" className="h-11 rounded-xl border-[#064e3b]/20 px-5 font-bold text-[#064e3b]">
            <Link href="/">
              <Home className="ml-2 size-4" />
              بازگشت به خانه
            </Link>
          </Button>
        </div>
        {process.env.NODE_ENV === "development" && (
          <details className="mt-6 text-right text-xs text-neutral-500">
            <summary className="cursor-pointer">جزئیات خطا (فقط محیط توسعه)</summary>
            <pre className="mt-2 overflow-auto rounded-lg bg-neutral-50 p-3" dir="ltr">{error.message}</pre>
          </details>
        )}
      </section>
    </main>
  )
}
