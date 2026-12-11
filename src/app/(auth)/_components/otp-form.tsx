"use client"
import { z } from "zod"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { toPersianDigits } from "@/components/ui/input"
import { useEffect, useState, useRef, useCallback } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { toast } from "sonner"
import { useTransition } from "react"
import { verifyOtpAction, loginAction } from "../login/action"

export const OtpSchema = z.object({
  code: z
    .string()
    .transform((val) => {
      // Convert Persian digits to English digits for validation
      return val.replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
    })
    .refine((val) => /^[0-9]+$/.test(val), "فقط عدد وارد کنید")
    .refine(
      (val) => val.length === 4,
      `کد باید ${toPersianDigits("4")} رقم باشد`
    ),
})

export default function OtpForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [isPending, startTransition] = useTransition()
  const [countdown, setCountdown] = useState(120) // 2 minutes
  const [canResend, setCanResend] = useState(false)
  const otpRef = useRef<HTMLDivElement>(null)

  const getSafeCallbackUrl = (raw: string | null): string | null => {
    if (!raw) return null
    if (raw.startsWith("/") && !raw.startsWith("//")) return raw
    return null
  }

  const form = useForm<z.infer<typeof OtpSchema>>({
    defaultValues: {
      code: "",
    },
    resolver: zodResolver(OtpSchema),
  })

  // Auto-focus on first OTP input when component mounts
  useEffect(() => {
    if (otpRef.current) {
      const firstInput = otpRef.current.querySelector(
        "input"
      ) as HTMLInputElement
      if (firstInput) {
        firstInput.focus()
      }
    }
  }, [])

  // Handle auto-fill and auto-submit when OTP is complete
  useEffect(() => {
    const subscription = form.watch((value, { name }) => {
      if (name === "code" && value.code && value.code.length === 4) {
        // Auto-submit when all 4 digits are filled
        const timer = setTimeout(() => {
          if (!isPending) {
            form.handleSubmit((values) => {
              const phoneNumber = searchParams.get("phone_number")
              if (!phoneNumber) {
                toast.error("شماره تماس یافت نشد")
                return
              }
              startTransition(async () => {
                try {
                  const result = await verifyOtpAction(
                    phoneNumber,
                    values.code
                  )
                  if (result.success) {
                    toast.success(result.message)
                    const cb = getSafeCallbackUrl(
                      searchParams.get("callbackUrl")
                    )
                    router.push(cb ?? "/")
                  } else {
                    toast.error(result.message)
                    form.setError("code", { message: result.message })
                  }
                } catch {
                  toast.error("خطا در ارتباط با سرور")
                }
              })
            })()
          }
        }, 500)

        return () => clearTimeout(timer)
      }
    })

    return () => subscription.unsubscribe()
  }, [form, isPending, searchParams, startTransition, router, form])

  // Countdown timer effect
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1)
      }, 1000)
      return () => clearTimeout(timer)
    } else {
      setCanResend(true)
    }
  }, [countdown])

  // Format countdown to MM:SS
  const formatCountdown = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes.toString().padStart(2, "0")}:${remainingSeconds
      .toString()
      .padStart(2, "0")}`
  }

  // Handle resend OTP
  const handleResendOtp = () => {
    if (canResend) {
      const phoneNumber = searchParams.get("phone_number")

      if (!phoneNumber) {
        toast.error("شماره تماس یافت نشد")
        return
      }

      startTransition(async () => {
        try {
          const result = await loginAction(phoneNumber)

          if (result.success) {
            toast.success(result.message)
            setCountdown(120) // Reset to 2 minutes
            setCanResend(false)
          } else {
            switch (result.status) {
              case "invalid_phone":
                toast.error(result.message)
                break
              case "server_error":
                toast.error(result.message)
                break
              default:
                toast.error(result.message)
            }
          }
        } catch {
          toast.error("خطا در ارسال مجدد کد")
        }
      })
    }
  }

  const onSubmit = useCallback(
    async (values: z.infer<typeof OtpSchema>) => {
      const phoneNumber = searchParams.get("phone_number")

      if (!phoneNumber) {
        toast.error("شماره تماس یافت نشد")
        return
      }

      startTransition(async () => {
        try {
          const result = await verifyOtpAction(phoneNumber, values.code)

          if (result.success) {
            toast.success(result.message)
            const cb = getSafeCallbackUrl(searchParams.get("callbackUrl"))
            router.push(cb ?? "/") // Redirect to callback or home page after successful login
          } else {
            toast.error(result.message)
            form.setError("code", { message: result.message })
          }
        } catch {
          toast.error("خطا در ارتباط با سرور")
        }
      })
    },
    [searchParams, startTransition, router, form]
  )

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex-1 flex flex-col justify-between gap-4 sm:gap-6 md:gap-8"
      >
        <div className="mt-4 sm:mt-6 md:mt-8">
          <FormField
            control={form.control}
            name="code"
            render={({ field, fieldState }) => (
              <FormItem className="w-full flex flex-col gap-y-2 sm:gap-y-3 md:gap-y-4 items-center justify-center">
                <FormControl>
                  <div ref={otpRef}>
                    <InputOTP
                      {...field}
                      maxLength={4}
                      aria-invalid={fieldState.error ? "true" : "false"}
                      inputMode="numeric"
                      pattern="[0-9]*"
                      autoComplete="one-time-code"
                      value={field.value.replace(/[^0-9]/g, "")} // Only allow numbers
                      onChange={(value) => {
                        // Convert Persian digits to English digits and filter non-numeric characters
                        const englishValue = value.replace(/[۰-۹]/g, (d) =>
                          String("۰۱۲۳۴۵۶۷۸۹".indexOf(d))
                        )
                        const numericValue = englishValue.replace(
                          /[^0-9]/g,
                          ""
                        )
                        field.onChange(numericValue)
                      }}
                      onKeyDown={(e) => {
                        // Allow both Persian and English digits, plus navigation keys
                        const allowedKeys = [
                          "Backspace",
                          "Delete",
                          "Tab",
                          "Escape",
                          "Enter",
                          "ArrowLeft",
                          "ArrowRight",
                          "ArrowUp",
                          "ArrowDown",
                          "Home",
                          "End",
                        ]

                        // Allow Persian digits (۰-۹) and English digits (0-9)
                        const isPersianDigit = /[۰-۹]/.test(e.key)
                        const isEnglishDigit = /[0-9]/.test(e.key)

                        if (
                          !allowedKeys.includes(e.key) &&
                          !isPersianDigit &&
                          !isEnglishDigit
                        ) {
                          e.preventDefault()
                        }
                      }}
                      onPaste={(e) => {
                        e.preventDefault()
                        const pastedText = e.clipboardData.getData("text")
                        // Convert Persian digits to English and filter non-numeric
                        const englishValue = pastedText.replace(/[۰-۹]/g, (d) =>
                          String("۰۱۲۳۴۵۶۷۸۹".indexOf(d))
                        )
                        const numericValue = englishValue.replace(
                          /[^0-9]/g,
                          ""
                        )
                        if (numericValue.length <= 4) {
                          field.onChange(numericValue)
                        }
                      }}
                    >
                      <InputOTPGroup dir="ltr">
                        <InputOTPSlot
                          index={0}
                          aria-invalid={fieldState.error ? "true" : "false"}
                        />
                        <InputOTPSlot
                          index={1}
                          aria-invalid={fieldState.error ? "true" : "false"}
                        />
                        <InputOTPSlot
                          index={2}
                          aria-invalid={fieldState.error ? "true" : "false"}
                        />
                        <InputOTPSlot
                          index={3}
                          aria-invalid={fieldState.error ? "true" : "false"}
                        />
                      </InputOTPGroup>
                    </InputOTP>
                  </div>
                </FormControl>
                <FormMessage className="text-xs sm:text-sm md:text-base" />
              </FormItem>
            )}
          />
        </div>

        <Link
          href={(() => {
            const cb = getSafeCallbackUrl(searchParams.get("callbackUrl"))
            return cb
              ? `/login?callbackUrl=${encodeURIComponent(cb)}`
              : "/login"
          })()}
          className="self-end text-info-300 text-xs sm:text-sm md:text-base"
        >
          ویرایش شماره
        </Link>

        {/* Resend OTP Section */}
        <div className="flex justify-center">
          {canResend ? (
            <Button
              variant={"link"}
              type="button"
              onClick={handleResendOtp}
              className="text-xs sm:text-sm md:text-base"
            >
              ارسال مجدد
            </Button>
          ) : (
            <span className="text-neutral-600 text-xs sm:text-sm md:text-base">
              ارسال مجدد تا {toPersianDigits(formatCountdown(countdown))}
            </span>
          )}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 md:gap-4">
          <Button
            className="md:flex-1 w-auto min-w-[50%] h-10 text-xs md:text-sm lg:h-12"
            disabled={canResend || isPending}
            type="submit"
          >
            {isPending ? "در حال ورود..." : "ورود"}
          </Button>
          <Link href={"/"} className="flex-1">
            <Button
              className="flex-1 w-full h-10 text-xs md:text-sm lg:h-12"
              variant={"outline"}
              disabled={isPending}
            >
              انصراف
            </Button>
          </Link>
        </div>
      </form>
    </Form>
  )
}
