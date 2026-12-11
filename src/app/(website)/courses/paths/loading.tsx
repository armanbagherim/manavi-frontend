import { Breadcrumb } from "@/components/ui/breadcrumb"

export default function LearningPathsLoading() {
  const breadcrumbItems = [
    { label: "خانه", href: "/" },
    { label: "دوره ها", href: "/courses" },
    { label: "مسیرهای یادگیری", isActive: true },
  ]

  return (
    <main className="container min-h-dvh">
      <div className="mb-8">
        <Breadcrumb items={breadcrumbItems} />
      </div>
      <div className="mb-6 h-8 w-48 animate-pulse rounded bg-neutral-100" />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="h-48 animate-pulse rounded-2xl border border-accent bg-white p-5"
          >
            <div className="mb-4 size-10 rounded-xl bg-neutral-100" />
            <div className="mb-3 h-5 w-2/3 rounded bg-neutral-100" />
            <div className="h-4 w-full rounded bg-neutral-100" />
            <div className="mt-2 h-4 w-4/5 rounded bg-neutral-100" />
          </div>
        ))}
      </div>
    </main>
  )
}
