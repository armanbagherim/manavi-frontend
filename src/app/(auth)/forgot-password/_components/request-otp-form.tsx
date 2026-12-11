"use client";

import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useTransition } from "react";
import { toast } from "sonner";
import { requestPasswordReset } from "@/lib/api/auth";
import { toPersianDigits } from "@/components/ui/input";

const RequestSchema = z.object({
  email: z
    .string()
    .min(1, "آدرس ایمیل را وارد کنید")
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "فرمت ایمیل نامعتبر است"),
});

export default function RequestOtpForm() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const form = useForm<z.infer<typeof RequestSchema>>({
    defaultValues: { email: "" },
    resolver: zodResolver(RequestSchema),
  });

  function onSubmit(values: z.infer<typeof RequestSchema>) {
    startTransition(async () => {
      try {
        await requestPasswordReset(values.email);
        toast.success("کد بازنشانی به ایمیل شما ارسال شد");
        router.push(
          `/forgot-password/verify?email=${encodeURIComponent(values.email)}`
        );
      } catch (error) {
        const message =
          error instanceof Error ? error.message : "خطا در ارتباط با سرور";
        toast.error(message);
        form.setError("email", { message });
      }
    });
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
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>آدرس ایمیل</FormLabel>
                <FormControl>
                  <Input
                    type="email"
                    dir="ltr"
                    placeholder="name@example.com"
                    autoComplete="email"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <p className="text-xs sm:text-sm md:text-base mt-2 sm:mt-3 md:mt-4 text-center text-neutral-600">
            کد {toPersianDigits("4")} رقمی برای بازنشانی رمز عبور به ایمیل شما
            ارسال می‌شود.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 md:gap-4">
          <Button
            className="md:flex-1 w-auto min-w-[50%] h-10 text-xs md:text-sm lg:h-12"
            type="submit"
            disabled={isPending}
          >
            {isPending ? "در حال ارسال..." : "ارسال کد"}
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
