import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, BookOpen, Check, Route, Sparkles } from "lucide-react"
import { Breadcrumb } from "@/components/ui/breadcrumb"
import { BackButton } from "@/components/shared"
import { EmptyState } from "@/components/shared/empty-state"
import { getLearningPathBySlug } from "@/lib/api/courses"

export const dynamic = "force-dynamic"

const PERSIAN_DIGITS = "۰۱۲۳۴۵۶۷۸۹"
const toFaDigits = (value: number): string =>
  String(value).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)])

interface LearningPathPageProps {
  params: Promise<{ slug: string }>
}

export default async function LearningPathDetailPage({
  params,
}: LearningPathPageProps) {
  const { slug } = await params
  const decodedSlug = decodeURIComponent(slug)

  let path
  try {
    path = await getLearningPathBySlug(decodedSlug)
  } catch (error) {
    console.error("Failed to fetch learning path:", error)
    throw new Error("خطا در بارگذاری مسیر یادگیری")
  }

  if (!path) notFound()

  const breadcrumbItems = [
    { label: "خانه", href: "/" },
    { label: "دوره ها", href: "/courses" },
    { label: "مسیرهای یادگیری", href: "/courses/paths" },
    { label: path.name, isActive: true },
  ]

  const courses = path.courses ?? []

  return (
    <main className="container min-h-dvh">
      <div className="mb-8 flex items-center justify-between">
        <Breadcrumb items={breadcrumbItems} />
        <BackButton
          useStoredPath={true}
          fallbackPath="/courses/paths"
          variant="link"
        />
      </div>

      <section className="relative mb-12 overflow-hidden rounded-[28px] border border-primary/15 bg-gradient-to-br from-white via-white to-primary/5 p-6 shadow-[0_24px_70px_-40px_rgba(14,180,141,0.45)] lg:p-9">
        <div className="absolute -end-20 -top-24 size-56 rounded-full bg-primary/10 blur-3xl" />
        <div className="relative">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-bold text-primary">
            <Route className="size-4" />
            مسیر یادگیری
          </span>
          <h1 className="text-2xl font-extrabold tracking-tight text-neutral-900 sm:text-3xl">
            {path.name}
          </h1>
          <p className="mt-3 text-sm leading-7 text-neutral-500">
            {toFaDigits(path.course_count ?? courses.length)} دوره، قدم‌به‌قدم تا رسیدن به هدف شما
          </p>
        </div>
        {path.description && (
          <p className="relative mt-5 max-w-3xl leading-8 text-neutral-600">{path.description}</p>
        )}
      </section>

      <div className="mb-5">
        <span className="inline-flex items-center gap-2 rounded-full border border-secondary/30 bg-secondary/10 px-3 py-1 text-xs font-bold text-secondary-700">
          <Sparkles className="size-4" />
          نقشه راه شما
        </span>
        <h2 className="mt-3 text-xl font-extrabold text-neutral-900 sm:text-2xl">
          دوره‌های این مسیر
        </h2>
        <p className="mt-2 text-sm leading-7 text-neutral-500">
          از اولین قدم شروع کنید و مسیر را به ترتیب ادامه دهید.
        </p>
      </div>

      {courses.length === 0 ? (
        <EmptyState
          title="دوره‌ای در این مسیر موجود نیست"
          description="به زودی دوره‌هایی به این مسیر اضافه خواهد شد."
          className="py-10"
        />
      ) : (
        <div className="relative pb-8">
          <div className="absolute bottom-0 right-5 top-5 w-px bg-gradient-to-b from-primary via-primary/40 to-primary/5" />
          <div className="space-y-5">
            {courses.map((course, index) => (
              <div key={course.id} className="relative pr-12">
                <div className="absolute right-0 top-5 z-10 flex size-10 items-center justify-center rounded-full border-4 border-[#FAFAF7] bg-primary text-white shadow-[0_8px_20px_-8px_rgba(14,180,141,0.8)]">
                  {index === 0 ? (
                    <BookOpen className="size-4" />
                  ) : (
                    <span className="text-sm font-extrabold">{toFaDigits(index + 1)}</span>
                  )}
                </div>
                <Link
                  href={`/courses/${course.id}/${course.slug}`}
                  className="group flex min-h-[92px] items-center justify-between gap-4 rounded-3xl border border-neutral-200/70 bg-white p-4 shadow-[0_16px_45px_-36px_rgba(15,23,42,0.55)] transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_24px_55px_-34px_rgba(14,180,141,0.55)] sm:p-5"
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <span className="hidden size-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary sm:flex">
                      <BookOpen className="size-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="mb-1 block text-xs font-bold text-primary">
                        مرحله {toFaDigits(index + 1)}
                      </span>
                      <span className="block truncate font-extrabold text-neutral-900 transition-colors group-hover:text-primary">
                        {course.title}
                      </span>
                    </span>
                  </div>
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-neutral-50 text-neutral-400 transition group-hover:bg-primary group-hover:text-white">
                    <ArrowLeft className="size-4" />
                  </span>
                </Link>
              </div>
            ))}
          </div>
          <div className="relative mt-5 flex items-center gap-3 pr-12 text-xs font-bold text-neutral-400">
            <span className="flex size-10 items-center justify-center rounded-full border-4 border-[#FAFAF7] bg-neutral-200 text-white">
              <Check className="size-4" />
            </span>
            پایان مسیر یادگیری
          </div>
        </div>
      )}
    </main>
  )
}
