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
import { setNewPassword } from "@/lib/api/auth";
import { toPersianDigits } from "@/components/ui/input";

const ResetSchema = z
  .object({
    password: z
      .string()
      .min(8, `رمز عبور باید حداقل ${toPersianDigits("8")} کاراکتر باشد`)
      .regex(/[A-Z]/, "رمز عبور باید شامل یک حرف بزرگ باشد")
      .regex(/[a-z]/, "رمز عبور باید شامل یک حرف کوچک باشد")
      .regex(/[0-9]/, "رمز عبور باید شامل یک عدد باشد"),
    confirmPassword: z.string().min(1, "تکرار رمز عبور را وارد کنید"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "رمز عبور و تکرار آن مطابقت ندارند",
    path: ["confirmPassword"],
  });

interface ResetPasswordFormProps {
  token: string;
}

export default function ResetPasswordForm({ token }: ResetPasswordFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const form = useForm<z.infer<typeof ResetSchema>>({
    defaultValues: { password: "", confirmPassword: "" },
    resolver: zodResolver(ResetSchema),
  });

  function onSubmit(values: z.infer<typeof ResetSchema>) {
    startTransition(async () => {
      try {
        await setNewPassword(token, values.password);
        toast.success("رمز عبور با موفقیت تغییر کرد");
        router.replace("/login");
      } catch (error) {
        toast.error(
          error instanceof Error ? error.message : "خطا در ارتباط با سرور"
        );
      }
    });
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex-1 flex flex-col justify-between gap-4 sm:gap-6 md:gap-8"
      >
        <div className="flex flex-col gap-y-4 sm:gap-y-6 my-4 sm:my-6 md:my-8">
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>رمز عبور جدید</FormLabel>
                <FormControl>
                  <Input
                    type="password"
                    autoComplete="new-password"
                    placeholder="رمز عبور خود را وارد کنید"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="confirmPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel>تکرار رمز عبور</FormLabel>
                <FormControl>
                  <Input
                    type="password"
                    autoComplete="new-password"
                    placeholder="رمز عبور را دوباره وارد کنید"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <p className="text-xs sm:text-sm text-center text-neutral-600">
            رمز عبور باید حداقل {toPersianDigits("8")} کاراکتر و شامل حرف بزرگ،
            حرف کوچک و عدد باشد.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 md:gap-4">
          <Button
            className="md:flex-1 w-auto min-w-[50%] h-10 text-xs md:text-sm lg:h-12"
            type="submit"
            disabled={isPending}
          >
            {isPending ? "در حال تغییر..." : "تغییر رمز عبور"}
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
