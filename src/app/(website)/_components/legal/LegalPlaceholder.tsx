import Link from "next/link"
import { Breadcrumb } from "@/components/ui/breadcrumb"
import { BackButton } from "@/components/shared"
import routes from "@/constants/routes"
import { FileText } from "lucide-react"

interface LegalPlaceholderProps {
  title: string
  description: string
}

export default function LegalPlaceholder({
  title,
  description,
}: LegalPlaceholderProps) {
  const breadcrumbItems = [
    { label: "خانه", href: routes.home },
    { label: title, isActive: true },
  ]

  return (
    <main className="container min-h-dvh">
      <div className="mb-8 flex items-center justify-between">
        <Breadcrumb items={breadcrumbItems} />
        <BackButton useStoredPath={true} fallbackPath="/" variant="link" />
      </div>

      <section className="mx-auto flex max-w-3xl flex-col gap-6 rounded-3xl border border-neutral-200/70 bg-white p-6 sm:p-10" dir="rtl">
        <div className="flex items-center gap-3">
          <span className="flex size-11 items-center justify-center rounded-xl bg-secondary/15">
            <FileText className="size-5 text-secondary" />
          </span>
          <h1 className="text-2xl font-extrabold text-neutral-900 sm:text-3xl">
            {title}
          </h1>
        </div>

        <p className="text-sm leading-8 text-neutral-600">{description}</p>

        <div className="rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 px-5 py-6 text-center">
          <p className="text-sm font-bold leading-8 text-neutral-700">
            متن نهایی این صفحه توسط کارفرما ارائه خواهد شد و در نسخه نهایی
            جایگزین می‌شود.
          </p>
          <p className="mt-2 text-xs leading-7 text-neutral-500">
            این صفحه تنها یک متن موقت است و نباید به‌عنوان متن رسمی یا تعهد
            حقوقی مورد استناد قرار گیرد.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-neutral-500">
          <Link href={routes.terms} className="hover:text-secondary">
            شرایط و ضوابط
          </Link>
          <Link href={routes.privacy} className="hover:text-secondary">
            سیاست حفظ حریم خصوصی
          </Link>
          <Link href={routes.contactUs} className="hover:text-secondary">
            تماس با ما
          </Link>
        </div>
      </section>
    </main>
  )
}
