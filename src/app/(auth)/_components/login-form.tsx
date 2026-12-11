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
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex-1 flex flex-col justify-between gap-4 sm:gap-6 md:gap-8"
      >
        <div className="my-4 sm:my-6 md:my-8">
          <FormField
            control={form.control}
            name="phoneNumber"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <div className="flex flex-row-reverse gap-x-1 sm:gap-x-2 items-center">
                    <Button
                      size={"icon"}
                      variant={"ghost-fill"}
                      className="rounded-md"
                    >
                      {formatNumber(98)}+
                    </Button>
                    <Input
                      type="text"
                      maxLength={10}
                      placeholder="شماره را بدون صفر وارد کنید"
                      value={field.value}
                      onChange={handlePhoneNumberChange}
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

          <p className="text-xs sm:text-sm md:text-base mt-2 sm:mt-3 md:mt-4 text-center text-neutral-600">
            پس از وارد کردن شماره یک کد ۴ رقمی برای شما پیامک خواهد شد.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 md:gap-4">
          <Button
            className="md:flex-1 w-auto min-w-[50%] h-10 text-xs md:text-sm lg:h-12"
            type="submit"
            disabled={isPending}
          >
            {isPending ? "در حال ارسال..." : "ورود"}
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

        <div className="text-center">
          <Link
            href="/forgot-password"
            className="text-info-300 text-xs sm:text-sm md:text-base hover:underline"
          >
            رمز عبور خود را فراموش کرده اید؟
          </Link>
        </div>
      </form>
    </Form>
  )
}
