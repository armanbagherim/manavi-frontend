import { auth } from "@/auth"
import LoginForm from "../_components/login-form"
import { redirect } from "next/navigation"

function getSafeCallbackUrl(raw?: string | string[]): string | null {
  const value = Array.isArray(raw) ? raw[0] : raw
  if (!value) return null
  if (value.startsWith("/") && !value.startsWith("//")) return value
  return null
}

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const session = await auth()
  const params = await searchParams
  const safeCallback = getSafeCallbackUrl(params?.callbackUrl)
  if (session?.user) {
    redirect(safeCallback || "/")
  }

  return (
    <div
      className="w-full max-w-sm sm:max-w-md md:max-w-lg 
        bg-white rounded-xl px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 
        py-6 sm:py-8 md:py-10 lg:py-12  
        shadow-xs leading-10 flex flex-col
        mx-auto"
    >
      <h1 className="text-lg md:text-xl font-bold mb-2 sm:mb-3 md:mb-4">
        ورود به حساب کاربری
      </h1>
      <p className="text-sm sm:text-base md:text-lg text-neutral-600 mb-4 sm:mb-6 md:mb-8">
        برای ورود به حساب کاربری شماره موبایل خود را وارد کنید.
      </p>

      <LoginForm />
    </div>
  )
}
