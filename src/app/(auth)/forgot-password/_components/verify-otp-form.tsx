"use client";

import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Button } from "@/components/ui/button";
import { toPersianDigits } from "@/components/ui/input";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useTransition,
} from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { confirmPasswordReset, requestPasswordReset } from "@/lib/api/auth";

const VerifySchema = z.object({
  code: z
    .string()
    .transform((val) =>
      val.replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
    )
    .refine((val) => /^[0-9]+$/.test(val), "فقط عدد وارد کنید")
    .refine(
      (val) => val.length === 4,
      `کد باید ${toPersianDigits("4")} رقم باشد`
    ),
});

interface VerifyOtpFormProps {
  email: string;
}

export default function VerifyOtpForm({ email }: VerifyOtpFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [countdown, setCountdown] = useState(120);
  const [canResend, setCanResend] = useState(false);
  const otpRef = useRef<HTMLDivElement>(null);
  const submittedRef = useRef(false);

  const form = useForm<z.infer<typeof VerifySchema>>({
    defaultValues: { code: "" },
    resolver: zodResolver(VerifySchema),
  });

  useEffect(() => {
    const firstInput = otpRef.current?.querySelector("input");
    firstInput?.focus();
  }, []);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
    setCanResend(true);
  }, [countdown]);

  const onSubmit = useCallback(
    async (values: z.infer<typeof VerifySchema>) => {
      if (submittedRef.current) return;
      submittedRef.current = true;
      try {
        const data = await confirmPasswordReset(email, values.code);
        toast.success("کد تایید شد");
        router.push(
          `/forgot-password/reset?token=${encodeURIComponent(data.reset_token)}`
        );
      } catch (error) {
        submittedRef.current = false;
        const message =
          error instanceof Error ? error.message : "خطا در ارتباط با سرور";
        toast.error(message);
        form.setError("code", { message });
        form.setValue("code", "");
      }
    },
    [email, router, form]
  );

  // Auto-submit once all four digits are entered, like the login OTP form.
  useEffect(() => {
    const subscription = form.watch((value, { name }) => {
      if (
        name === "code" &&
        value.code?.length === 4 &&
        !isPending &&
        !submittedRef.current
      ) {
        void form.handleSubmit(onSubmit)();
      }
    });
    return () => subscription.unsubscribe();
  }, [form, isPending, onSubmit]);

  const handleResend = () => {
    if (!canResend || isPending) return;
    startTransition(async () => {
      try {
        await requestPasswordReset(email);
        toast.success("کد جدید ارسال شد");
        setCountdown(120);
        setCanResend(false);
        form.setValue("code", "");
        submittedRef.current = false;
      } catch (error) {
        toast.error(
          error instanceof Error ? error.message : "خطا در ارسال مجدد کد"
        );
      }
    });
  };

  const formatCountdown = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remaining = seconds % 60;
    return `${minutes.toString().padStart(2, "0")}:${remaining
      .toString()
      .padStart(2, "0")}`;
  };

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
                      value={field.value.replace(/[^0-9]/g, "")}
                      onChange={(value) => {
                        const englishValue = value.replace(/[۰-۹]/g, (d) =>
                          String("۰۱۲۳۴۵۶۷۸۹".indexOf(d))
                        );
                        field.onChange(englishValue.replace(/[^0-9]/g, ""));
                      }}
                      onKeyDown={(e) => {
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
                        ];
                        if (
                          !allowedKeys.includes(e.key) &&
                          !/[۰-۹0-9]/.test(e.key)
                        ) {
                          e.preventDefault();
                        }
                      }}
                      onPaste={(e) => {
                        e.preventDefault();
                        const pasted = e.clipboardData.getData("text");
                        const englishValue = pasted.replace(/[۰-۹]/g, (d) =>
                          String("۰۱۲۳۴۵۶۷۸۹".indexOf(d))
                        );
                        const numericValue = englishValue.replace(
                          /[^0-9]/g,
                          ""
                        );
                        if (numericValue.length <= 4) {
                          field.onChange(numericValue);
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
          href="/forgot-password"
          className="self-end text-info-300 text-xs sm:text-sm md:text-base"
        >
          ویرایش ایمیل
        </Link>

        <div className="flex justify-center">
          {canResend ? (
            <Button
              variant="link"
              type="button"
              onClick={handleResend}
              disabled={isPending}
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
            type="submit"
            disabled={isPending}
          >
            {isPending ? "در حال تایید..." : "تایید کد"}
          </Button>
          <Link href="/login" className="flex-1">
            <Button
              className="flex-1 w-full h-10 text-xs md:text-sm lg:h-12"
              variant="outline"
              disabled={isPending}
            >
              انصراف
            </Button>
          </Link>
        </div>
      </form>
    </Form>
  );
}
