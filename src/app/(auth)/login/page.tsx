import { auth } from "@/auth"
import LoginForm from "../_components/login-form"
import { redirect } from "next/navigation"
import { ArrowUpLeft, HeartHandshake, ShieldCheck, Sparkles } from "lucide-react"
import Link from "next/link"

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
    <div className="mx-auto grid w-full max-w-5xl overflow-hidden rounded-[32px] border border-white/70 bg-white shadow-[0_32px_100px_-45px_rgba(15,52,48,0.35)] md:min-h-[590px] md:grid-cols-[1fr_1.05fr]">
      <aside className="relative hidden overflow-hidden bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-800 p-10 text-white md:flex md:flex-col md:justify-between lg:p-12">
        <div className="absolute -left-24 -top-24 size-80 rounded-full border border-white/10" />
        <div className="absolute -bottom-36 -right-20 size-96 rounded-full border border-white/10" />
        <div className="relative">
          <span className="flex size-14 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/15">
            <HeartHandshake className="size-7 text-emerald-200" />
          </span>
          <p className="mt-10 text-sm font-semibold text-emerald-200">به جمع همراهان بپیوندید</p>
          <h2 className="mt-3 text-3xl font-black leading-[1.8] lg:text-4xl">
            قدمی کوچک،
            <br />
            برای تغییری بزرگ
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-8 text-white/70">
            وارد حساب کاربری‌تان شوید و مسیر یادگیری و همراهی‌تان را ادامه دهید.
          </p>
        </div>
        <div className="relative flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-4">
          <Sparkles className="size-5 shrink-0 text-amber-200" />
          <span className="text-xs leading-6 text-white/80">هر روز، فرصتی تازه برای رشد و آگاهی</span>
        </div>
      </aside>

      <div className="flex flex-col justify-center px-6 py-10 sm:px-10 md:px-12 lg:px-16">
        <div className="mb-8 flex items-center gap-2 text-xs font-semibold text-emerald-700 md:hidden">
          <HeartHandshake className="size-5" />
          مسیر آگاهی
        </div>
        <div className="mb-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-[11px] font-bold text-emerald-800">
            <ShieldCheck className="size-3.5" />
            ورود امن با شماره همراه
          </span>
          <h1 className="mt-5 text-2xl font-black tracking-tight text-neutral-900 sm:text-3xl">
            خوش آمدید
          </h1>
          <p className="mt-2 text-sm leading-7 text-neutral-500">
            شماره موبایل خود را وارد کنید تا کد ورود برایتان پیامک شود.
          </p>
        </div>
        <LoginForm />
        <Link href="/" className="mt-7 inline-flex items-center gap-1 self-start text-xs font-semibold text-neutral-400 transition hover:text-emerald-700">
          بازگشت به صفحه اصلی
          <ArrowUpLeft className="size-3.5" />
        </Link>
      </div>
    </div>
  )
}
