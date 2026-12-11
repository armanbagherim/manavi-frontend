"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

type Phase = "loading" | "leaving" | "done"

export default function SplashScreen() {
  const [phase, setPhase] = useState<Phase>("loading")

  useEffect(() => {
    let leaveTimer: ReturnType<typeof setTimeout> | undefined
    const startedAt = Date.now()
    const minDuration = 1400

    const startLeave = () => {
      const elapsed = Date.now() - startedAt
      const wait = Math.max(0, minDuration - elapsed)
      leaveTimer = setTimeout(() => setPhase("leaving"), wait)
    }

    if (document.readyState === "complete") {
      startLeave()
    } else {
      window.addEventListener("load", startLeave, { once: true })
    }

    const fallback = setTimeout(() => {
      if (document.readyState !== "complete") startLeave()
    }, 5000)

    return () => {
      window.removeEventListener("load", startLeave)
      clearTimeout(fallback)
      if (leaveTimer) clearTimeout(leaveTimer)
    }
  }, [])

  useEffect(() => {
    if (phase !== "leaving") return
    const timer = setTimeout(() => setPhase("done"), 550)
    return () => clearTimeout(timer)
  }, [phase])

  if (phase === "done") return null

  return (
    <div
      className={cn(
        "fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white",
        phase === "leaving" && "animate-splash-leave"
      )}
      dir="rtl"
      aria-hidden={phase === "leaving"}
    >
      <div className="relative flex size-44 items-center justify-center sm:size-52">
        <div className="absolute inset-0 animate-spin">
          <svg viewBox="0 0 100 100" className="size-full" fill="none">
            <circle cx="50" cy="50" r="46" stroke="#EDEDED" strokeWidth="3" />
            <circle
              cx="50"
              cy="50"
              r="46"
              stroke="#E3AB50"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="90 200"
            />
          </svg>
        </div>
        <img
          src="/assets/logo-fill.svg"
          alt="آموزش معنوی"
          className="relative size-28 animate-splash-scale object-contain sm:size-32"
        />
      </div>

      <p
        className="mt-5 animate-splash-scale text-lg font-bold text-neutral-800 sm:text-xl"
        style={{ animationDelay: "120ms" }}
      >
        آموزش معنوی
      </p>
    </div>
  )
}
