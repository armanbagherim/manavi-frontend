import Link from "next/link"
import { Route } from "lucide-react"
import { Breadcrumb } from "@/components/ui/breadcrumb"
import { BackButton } from "@/components/shared"
import { EmptyState } from "@/components/shared/empty-state"
import { getLearningPaths } from "@/lib/api/courses"

export const dynamic = "force-dynamic"

const PERSIAN_DIGITS = "۰۱۲۳۴۵۶۷۸۹"
const toFaDigits = (value: number): string =>
  String(value).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)])

export default async function LearningPathsPage() {
  const breadcrumbItems = [
    { label: "خانه", href: "/" },
    { label: "دوره ها", href: "/courses" },
    { label: "مسیرهای یادگیری", isActive: true },
  ]

  let paths: Awaited<ReturnType<typeof getLearningPaths>> = []
  let loadError = false
  try {
    paths = await getLearningPaths()
  } catch (error) {
    console.error("Failed to fetch learning paths:", error)
    loadError = true
  }

  return (
    <main className="container min-h-dvh">
      <div className="mb-8 flex items-center justify-between">
        <Breadcrumb items={breadcrumbItems} />
        <BackButton useStoredPath={true} fallbackPath="/courses" variant="link" />
      </div>

      <h1 className="mb-6 text-2xl font-bold text-neutral-900">مسیرهای یادگیری</h1>

      {loadError ? (
        <EmptyState
          title="خطا در بارگذاری مسیرها"
          description="لطفاً کمی بعد دوباره تلاش کنید."
          className="py-10"
        />
      ) : paths.length === 0 ? (
        <EmptyState
          title="مسیر یادگیری موجود نیست"
          description="به زودی مسیرهای یادگیری جدیدی اضافه خواهد شد."
          className="py-10"
        />
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {paths.map((path) => (
            <Link
              key={path.id}
              href={`/courses/paths/${path.slug}`}
              className="group rounded-2xl border border-accent bg-white p-5 transition-all hover:border-primary hover:shadow-md"
            >
              <div className="mb-3 flex items-center justify-between gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Route className="size-5" />
                </span>
                <span className="text-sm text-neutral-600">
                  {toFaDigits(path.course_count ?? 0)} دوره
                </span>
              </div>
              <h2 className="text-lg font-bold text-neutral-900 group-hover:text-primary">
                {path.name}
              </h2>
              {path.description && (
                <p className="mt-2 line-clamp-3 text-sm leading-6 text-neutral-600">
                  {path.description}
                </p>
              )}
            </Link>
          ))}
        </div>
      )}
    </main>
  )
}
