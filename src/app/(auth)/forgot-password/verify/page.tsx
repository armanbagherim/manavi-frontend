import { redirect } from "next/navigation";
import { toPersianDigits } from "@/components/ui/input";
import VerifyOtpForm from "../_components/verify-otp-form";

export const metadata = {
  title: "تایید کد بازنشانی رمز عبور",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default async function VerifyResetPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string | string[] }>;
}) {
  const params = await searchParams;
  const rawEmail = Array.isArray(params.email) ? params.email[0] : params.email;
  const email = rawEmail?.trim();

  if (!email || !EMAIL_PATTERN.test(email)) {
    redirect("/forgot-password");
  }

  return (
    <div
      className="w-full max-w-sm sm:max-w-md md:max-w-lg 
        bg-white rounded-xl px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 
        py-6 sm:py-8 md:py-10 lg:py-12  
        shadow-xs leading-10 flex flex-col
        mx-auto"
    >
      <h1 className="text-lg sm:text-xl md:text-2xl font-bold mb-2 sm:mb-3 md:mb-4">
        تایید کد بازنشانی
      </h1>
      <p className="text-sm sm:text-base md:text-lg text-neutral-600 mb-4 sm:mb-6 md:mb-8">
        کد {toPersianDigits("4")} رقمی ارسال شده به{" "}
        <span dir="ltr" className="inline-block">
          {email}
        </span>{" "}
        را وارد کنید.
      </p>

      <VerifyOtpForm email={email} />
    </div>
  );
}
