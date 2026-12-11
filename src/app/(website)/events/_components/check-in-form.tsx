"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { useSession } from "next-auth/react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { checkInTicket } from "@/lib/api/community"
import type {
  BarcodeDetectorLike,
  BarcodeDetectorConstructor,
  CheckInFailure,
  CheckInSuccess,
} from "@/types/events"
import {
  CalendarDays,
  Camera,
  CircleCheck,
  CircleX,
  Loader2,
  ScanLine,
  Ticket,
  UserRound,
} from "lucide-react"

function formatDate(dateStr: string) {
  try {
    return new Date(dateStr).toLocaleDateString("fa-IR", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  } catch {
    return dateStr
  }
}

export default function CheckInForm() {
  const { data: sessionData } = useSession()
  const router = useRouter()
  const accessToken = sessionData?.accessToken as string | undefined

  const [ticketCode, setTicketCode] = useState("")
  const [loading, setLoading] = useState(false)
  const [scanning, setScanning] = useState(false)
  const [scanSupported, setScanSupported] = useState(false)
  const [success, setSuccess] = useState<CheckInSuccess | null>(null)
  const [failure, setFailure] = useState<string | null>(null)

  const videoRef = useRef<HTMLVideoElement>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const frameRef = useRef<number | null>(null)
  const detectorRef = useRef<BarcodeDetectorLike | null>(null)

  useEffect(() => {
    const detector = (
      window as unknown as { BarcodeDetector?: BarcodeDetectorConstructor }
    ).BarcodeDetector
    if (typeof detector === "function") setScanSupported(true)
  }, [])

  const stopScan = useCallback(() => {
    if (frameRef.current != null) cancelAnimationFrame(frameRef.current)
    frameRef.current = null
    streamRef.current?.getTracks().forEach((track) => track.stop())
    streamRef.current = null
    detectorRef.current = null
    if (videoRef.current) videoRef.current.srcObject = null
    setScanning(false)
  }, [])

  useEffect(() => stopScan, [stopScan])

  const startScan = async () => {
    if (!navigator.mediaDevices?.getUserMedia) {
      toast.error("دستگاه شما از اسکن دوربین پشتیبانی نمی‌کند")
      return
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      })
      streamRef.current = stream
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        await videoRef.current.play()
      }
      const Detector = (
        window as unknown as { BarcodeDetector?: BarcodeDetectorConstructor }
      ).BarcodeDetector!
      const detector = new Detector({ formats: ["qr_code", "code_128", "ean_13"] })
      detectorRef.current = detector
      setScanning(true)

      const tick = async () => {
        if (!videoRef.current || videoRef.current.readyState < 2) {
          frameRef.current = requestAnimationFrame(tick)
          return
        }
        try {
          const codes = await detector.detect(videoRef.current)
          const value = codes?.[0]?.rawValue?.trim()
          if (value) {
            setTicketCode(value)
            setSuccess(null)
            setFailure(null)
            toast.success("کد بلیت شناسایی شد")
            stopScan()
            return
          }
        } catch {
          // A single failed frame should not stop the scanner.
        }
        frameRef.current = requestAnimationFrame(tick)
      }
      frameRef.current = requestAnimationFrame(tick)
    } catch {
      toast.error("دسترسی به دوربین ممکن نشد، لطفاً کد را به‌صورت دستی وارد کنید")
      stopScan()
    }
  }

  const handleSubmit = async () => {
    const code = ticketCode.trim()
    if (!code) {
      toast.error("لطفاً کد بلیت را وارد کنید")
      return
    }
    if (!accessToken) {
      toast.error("لطفاً ابتدا وارد حساب کاربری خود شوید")
      router.push("/login")
      return
    }
    setLoading(true)
    setSuccess(null)
    setFailure(null)
    try {
      const response = await checkInTicket(code, accessToken)
      if (response.ok) {
        setSuccess(response)
        toast.success("حضور با موفقیت ثبت شد")
      } else {
        const failed = response as CheckInFailure
        setFailure(
          failed.detail || failed.message || "ثبت حضور ناموفق بود. لطفاً کد بلیت را بررسی کنید."
        )
      }
    } catch (error) {
      setFailure(error instanceof Error ? error.message : "خطا در ثبت حضور")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="relative overflow-hidden rounded-[28px] border border-neutral-200/70 bg-white p-5 shadow-[0_24px_70px_-50px_rgba(15,23,42,0.4)] sm:p-7">
        <div
          className="pointer-events-none absolute -left-16 -top-20 size-48 rounded-full bg-primary/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative flex flex-col gap-5">
          <div className="flex items-center gap-3 border-b border-neutral-100 pb-5">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <ScanLine className="size-5" />
            </span>
            <div className="flex flex-col gap-1">
              <h2 className="text-base font-extrabold text-neutral-900">
                ثبت حضور مهمان
              </h2>
              <p className="text-xs leading-6 text-neutral-500">
                کد بلیت را وارد کنید یا با دوربین، کد QR را اسکن نمایید.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="ticket-code" className="text-xs font-bold text-neutral-700">
              کد بلیت
            </label>
            <div className="relative">
              <Ticket className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-neutral-400" />
              <Input
                id="ticket-code"
                dir="ltr"
                value={ticketCode}
                onChange={(e) => setTicketCode(e.target.value)}
                placeholder="MNV-XXXXXX"
                className="h-12 rounded-xl border-neutral-200 bg-neutral-50/50 pl-10 font-mono tracking-wider focus-visible:border-primary focus-visible:ring-primary/15"
              />
            </div>
          </div>

          <div
            className={`relative overflow-hidden rounded-2xl border border-primary/20 bg-neutral-950 ${
              scanning ? "block" : "hidden"
            }`}
          >
            <video
              ref={videoRef}
              playsInline
              muted
              className="max-h-72 w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-center gap-2 bg-gradient-to-t from-neutral-950/90 to-transparent px-4 py-3 text-[10px] font-bold text-white">
              <Camera className="size-3.5" />
              کد QR بلیت را مقابل دوربین قرار دهید
            </div>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <Button
              onClick={handleSubmit}
              disabled={loading}
              className="h-11 w-full rounded-xl bg-primary px-6 text-sm font-bold text-white hover:bg-primary/90 sm:w-auto"
            >
              {loading ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  در حال بررسی...
                </>
              ) : (
                <>
                  <CircleCheck className="size-4" />
                  ثبت حضور
                </>
              )}
            </Button>

            {scanSupported && (
              <Button
                type="button"
                variant="outline"
                onClick={scanning ? stopScan : startScan}
                className="h-11 w-full rounded-xl border-neutral-200 px-5 text-xs font-bold text-neutral-700 hover:border-primary/40 hover:text-primary-800 sm:w-auto"
              >
                <ScanLine className="size-4" />
                {scanning ? "توقف اسکن" : "اسکن کد QR"}
              </Button>
            )}
          </div>

          {!scanSupported && (
            <p className="flex items-start gap-1.5 rounded-xl bg-neutral-50 px-3 py-2 text-[11px] leading-6 text-neutral-400">
              <Camera className="mt-0.5 size-3.5 shrink-0" />
              مرورگر شما از اسکن خودکار پشتیبانی نمی‌کند؛ کد بلیت را به‌صورت
              دستی وارد کنید.
            </p>
          )}
        </div>
      </div>

      {success && (
        <div className="relative overflow-hidden rounded-[28px] border border-primary/20 bg-gradient-to-br from-white via-white to-primary/[0.07] p-5 shadow-[0_24px_70px_-45px_rgba(14,180,141,0.5)] sm:p-7">
          <div className="flex items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-full bg-primary/10 text-primary">
              <CircleCheck className="size-6" />
            </span>
            <div className="flex flex-col gap-0.5">
              <h2 className="text-base font-extrabold text-neutral-900">
                حضور با موفقیت ثبت شد
              </h2>
              <p className="text-[11px] text-neutral-500">
                بلیت معتبر بود و مهمان به رویداد وارد شد.
              </p>
            </div>
          </div>

          <dl className="mt-5 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
            <div className="flex items-center gap-3 rounded-2xl bg-white p-3.5">
              <span className="flex size-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <UserRound className="size-4" />
              </span>
              <div className="flex flex-col">
                <dt className="text-[10px] text-neutral-400">نام حاضر</dt>
                <dd className="text-xs font-extrabold text-neutral-900">
                  {success.attendee_name}
                </dd>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl bg-white p-3.5">
              <span className="flex size-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Ticket className="size-4" />
              </span>
              <div className="flex flex-col">
                <dt className="text-[10px] text-neutral-400">رویداد</dt>
                <dd className="text-xs font-extrabold text-neutral-900">
                  {success.event_title}
                </dd>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl bg-white p-3.5">
              <span className="flex size-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <ScanLine className="size-4" />
              </span>
              <div className="flex flex-col">
                <dt className="text-[10px] text-neutral-400">کد بلیت</dt>
                <dd className="font-mono text-xs font-extrabold text-neutral-900" dir="ltr">
                  {success.ticket_code}
                </dd>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl bg-white p-3.5">
              <span className="flex size-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <CalendarDays className="size-4" />
              </span>
              <div className="flex flex-col">
                <dt className="text-[10px] text-neutral-400">زمان ثبت حضور</dt>
                <dd className="text-xs font-extrabold text-neutral-900">
                  {formatDate(success.checked_in_at)}
                </dd>
              </div>
            </div>
          </dl>
        </div>
      )}

      {failure && (
        <div className="flex items-start gap-3 rounded-[24px] border border-red-200 bg-red-50/70 p-5">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white text-red-500 shadow-sm">
            <CircleX className="size-5" />
          </span>
          <div className="flex flex-col gap-1">
            <span className="text-sm font-extrabold text-red-800">
              ثبت حضور ناموفق بود
            </span>
            <span className="text-xs leading-6 text-red-700">{failure}</span>
          </div>
        </div>
      )}
    </div>
  )
}
