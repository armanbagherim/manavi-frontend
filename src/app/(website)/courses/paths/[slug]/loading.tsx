import { Breadcrumb } from "@/components/ui/breadcrumb"

const breadcrumbItems = [
  { label: "خانه", href: "/" },
  { label: "دوره ها", href: "/courses" },
  { label: "مسیرهای یادگیری", href: "/courses/paths" },
]

export default function LearningPathDetailLoading() {
  return (
    <main className="container min-h-dvh">
      <div className="mb-8">
        <Breadcrumb items={[...breadcrumbItems, { label: "مسیر یادگیری", isActive: true }]} />
      </div>
      <div className="mb-12 h-44 animate-pulse rounded-[28px] border border-neutral-200 bg-white" />
      <div className="mb-6 h-16 w-64 animate-pulse rounded bg-neutral-100" />
      <div className="relative space-y-5 pb-8 pr-12">
        <div className="absolute bottom-0 right-5 top-5 w-px bg-neutral-200" />
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="h-24 animate-pulse rounded-3xl border border-neutral-200 bg-white" />
        ))}
      </div>
    </main>
  )
}
