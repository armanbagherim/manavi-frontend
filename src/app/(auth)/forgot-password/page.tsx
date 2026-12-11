import RequestOtpForm from "./_components/request-otp-form";
import { toPersianDigits } from "@/components/ui/input";

export const metadata = {
  title: "بازیابی رمز عبور",
};

export default function ForgotPasswordPage() {
  return (
    <div
      className="w-full max-w-sm sm:max-w-md md:max-w-lg 
        bg-white rounded-xl px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 
        py-6 sm:py-8 md:py-10 lg:py-12  
        shadow-xs leading-10 flex flex-col
        mx-auto"
    >
      <h1 className="text-lg sm:text-xl md:text-2xl font-bold mb-2 sm:mb-3 md:mb-4">
        بازیابی رمز عبور
      </h1>
      <p className="text-sm sm:text-base md:text-lg text-neutral-600 mb-4 sm:mb-6 md:mb-8">
        ایمیل خود را وارد کنید تا کد {toPersianDigits("4")} رقمی بازنشانی رمز
        عبور برایتان ارسال شود.
      </p>

      <RequestOtpForm />
    </div>
  );
}
