"use client"
import { useRouter, useSearchParams } from "next/navigation"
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
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import Link from "next/link"
import { loginAction } from "../login/action"
import { toPersianDigits } from "@/components/ui/input"
import { formatNumber } from "@/lib/utils"
import { useTransition } from "react"
import { ArrowLeft, Smartphone } from "lucide-react"

// Function to convert Persian digits to English
const persianToEnglish = (str: string): string => {
  const persianDigits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"]
  const englishDigits = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"]

  return str
    .split("")
    .map((char) => {
      const persianIndex = persianDigits.indexOf(char)
      return persianIndex !== -1 ? englishDigits[persianIndex] : char
    })
    .join("")
}

// Function to remove leading zeros
const removeLeadingZeros = (value: string): string => {
  return value.replace(/^0+/, "")
}

export const LoginSchema = z.object({
  phoneNumber: z
    .string()
    .regex(/^\d+$/, "فقط عدد وارد کنید")
    .min(10, `شماره تماس باید ${toPersianDigits("10")} رقم باشد`)
    .refine((value) => value.startsWith("9"), "فرمت شماره تماس اشتباه است"),
})

export default function LoginForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [isPending, startTransition] = useTransition()

  const form = useForm<z.infer<typeof LoginSchema>>({
    defaultValues: {
      phoneNumber: "",
    },
    resolver: zodResolver(LoginSchema),
  })

  async function onSubmit(values: z.infer<typeof LoginSchema>) {
    startTransition(async () => {
      try {
        const result = await loginAction(values.phoneNumber)

        if (result.success) {
          toast.success(result.message)
          const cb = searchParams.get("callbackUrl")
          let nextUrl = `/login/verify-otp?phone_number=${values.phoneNumber}`
          if (cb && cb.startsWith("/") && !cb.startsWith("//")) {
            nextUrl += `&callbackUrl=${encodeURIComponent(cb)}`
          }
          router.push(nextUrl)
        } else {
          switch (result.status) {
            case "invalid_phone":
              toast.error(result.message)
              form.setError("phoneNumber", { message: result.message })
              break
            case "server_error":
              toast.error(result.message)
              break
            default:
              toast.error(result.message)
          }
        }
      } catch {
        toast.error("خطا در ارتباط با سرور")
      }
    })
  }

  const handlePhoneNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value

    // Convert Persian digits to English
    value = persianToEnglish(value)

    // Remove any non-numeric characters
    value = value.replace(/[^0-9]/g, "")

    // Remove leading zeros
    value = removeLeadingZeros(value)

    // Update the form field
    form.setValue("phoneNumber", value)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-6">
          <FormField
            control={form.control}
            name="phoneNumber"
            render={({ field }) => (
              <FormItem className="space-y-2">
                <FormControl>
                  <div className="flex h-14 items-center gap-3 rounded-2xl border border-neutral-200 bg-neutral-50/70 px-4 transition focus-within:border-emerald-600 focus-within:bg-white focus-within:ring-4 focus-within:ring-emerald-600/10">
                    <Smartphone className="size-5 shrink-0 text-emerald-700" />
                    <span className="border-l border-neutral-200 pl-3 text-sm font-bold text-neutral-500" dir="ltr">
                      +{formatNumber(98)}
                    </span>
                    <Input
                      type="text"
                      maxLength={10}
                      autoComplete="tel-national"
                      inputMode="numeric"
                      aria-label="شماره موبایل بدون صفر"
                      placeholder="شماره موبایل"
                      value={field.value}
                      onChange={handlePhoneNumberChange}
                      className="h-full border-0 bg-transparent px-0 text-left text-base font-bold tracking-wider shadow-none focus-visible:ring-0"
                      dir="ltr"
                      onKeyDown={(e) => {
                        // Allow: backspace, delete, tab, escape, enter, and navigation keys
                        if (
                          [8, 9, 27, 13, 46, 37, 38, 39, 40].includes(
                            e.keyCode
                          ) ||
                          // Allow Ctrl+A, Ctrl+C, Ctrl+V, Ctrl+X
                          (e.keyCode === 65 && e.ctrlKey === true) ||
                          (e.keyCode === 67 && e.ctrlKey === true) ||
                          (e.keyCode === 86 && e.ctrlKey === true) ||
                          (e.keyCode === 88 && e.ctrlKey === true)
                        ) {
                          return
                        }
                        // Allow numeric keys (both English and Persian)
                        const persianDigits = [
                          "۰",
                          "۱",
                          "۲",
                          "۳",
                          "۴",
                          "۵",
                          "۶",
                          "۷",
                          "۸",
                          "۹",
                        ]
                        const englishDigits = [
                          "0",
                          "1",
                          "2",
                          "3",
                          "4",
                          "5",
                          "6",
                          "7",
                          "8",
                          "9",
                        ]
                        const allowedKeys = [
                          ...englishDigits,
                          ...persianDigits,
                        ]

                        if (!allowedKeys.includes(e.key)) {
                          e.preventDefault()
                        }
                      }}
                      onPaste={(e) => {
                        e.preventDefault()
                        const pastedText =
                          e.clipboardData.getData("text/plain")
                        // Convert Persian digits to English and remove non-numeric characters
                        let numericOnly = persianToEnglish(pastedText).replace(
                          /[^0-9]/g,
                          ""
                        )
                        // Remove leading zeros
                        numericOnly = removeLeadingZeros(numericOnly)

                        if (numericOnly) {
                          field.onChange(numericOnly)
                        }
                      }}
                    />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <p className="text-xs leading-6 text-neutral-400">
            شماره را بدون صفر وارد کنید؛ کد تأیید چهاررقمی برایتان پیامک می‌شود.
          </p>
        <div className="flex flex-col gap-3">
          <Button
            className="h-14 w-full rounded-2xl bg-emerald-800 text-sm font-bold text-white shadow-lg shadow-emerald-900/15 transition hover:bg-emerald-900"
            type="submit"
            disabled={isPending}
          >
            {isPending ? "در حال ارسال کد..." : "دریافت کد ورود"}
            {!isPending && <ArrowLeft className="size-4" />}
          </Button>
        </div>

        <div className="text-center">
          <Link
            href="/forgot-password"
            className="text-xs font-semibold text-neutral-500 transition hover:text-emerald-700"
          >
            رمز عبور خود را فراموش کرده اید؟
          </Link>
        </div>
      </form>
    </Form>
  )
}
