import { redirect } from "next/navigation";
import ResetPasswordForm from "../_components/reset-password-form";

export const metadata = {
  title: "تنظیم رمز عبور جدید",
};

export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string | string[] }>;
}) {
  const params = await searchParams;
  const rawToken = Array.isArray(params.token) ? params.token[0] : params.token;
  const token = rawToken?.trim();

  if (!token) {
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
        تنظیم رمز عبور جدید
      </h1>
      <p className="text-sm sm:text-base md:text-lg text-neutral-600 mb-4 sm:mb-6 md:mb-8">
        رمز عبور جدید خود را وارد و تایید کنید.
      </p>

      <ResetPasswordForm token={token} />
    </div>
  );
}
