import { Breadcrumb } from "@/components/ui/breadcrumb"
import { BackButton } from "@/components/shared"
import { routes } from "@/constants/routes"
import CheckInForm from "../_components/check-in-form"
import { ScanLine, ShieldCheck } from "lucide-react"

export const metadata = {
  title: "ثبت حضور در رویداد",
  description: "ثبت حضور حاضران رویداد با کد بلیت یا اسکن کد QR.",
}

export default function EventCheckInPage() {
  const breadcrumbItems = [
    { label: "خانه", href: routes.home },
    { label: "همایش‌ها و رویدادها", href: routes.events },
    { label: "ثبت حضور", isActive: true },
  ]

  return (
    <main className="container min-h-dvh px-4 pb-16 sm:px-5 lg:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 pt-6">
        <Breadcrumb items={breadcrumbItems} />
        <BackButton useStoredPath={true} fallbackPath="/events" variant="link" />
      </div>

      <div className="mx-auto flex w-full max-w-3xl flex-col gap-5">
        <section className="relative overflow-hidden rounded-[28px] border border-neutral-200/70 bg-gradient-to-br from-white via-white to-primary/5 px-5 py-7 animate-in fade-in slide-in-from-bottom-4 duration-700 motion-reduce:animate-none sm:px-9 sm:py-9">
          <div
            className="pointer-events-none absolute -left-20 -top-24 size-56 rounded-full bg-primary/10 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative flex flex-col gap-3">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-bold text-primary">
              <ScanLine className="size-3.5" />
              ثبت حضور
            </span>
            <h1 className="text-2xl font-extrabold leading-snug tracking-tight text-neutral-900 sm:text-3xl">
              ثبت حضور در رویداد
            </h1>
            <p className="max-w-xl text-sm leading-7 text-neutral-500">
              کد بلیت حاضر را وارد کنید یا با دوربین، کد QR بلیت را اسکن نمایید.
              این صفحه برای مسئولان رویداد طراحی شده است.
            </p>
            <span className="mt-1 inline-flex w-fit items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-[11px] font-bold text-neutral-500">
              <ShieldCheck className="size-3.5 text-primary" />
              فقط مسئولان رویداد به این بخش دسترسی دارند
            </span>
          </div>
        </section>

        <CheckInForm />
      </div>
    </main>
  )
}
