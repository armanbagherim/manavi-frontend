import { Breadcrumb } from "@/components/ui/breadcrumb"
import { BackButton } from "@/components/shared"
import CourseCardSkeleton from "@/app/(website)/courses/_components/course-card-skeleton"

export default function CoursesByCategoryLoading() {
  const breadcrumbItems = [
    { label: "خانه", href: "/" },
    { label: "دوره ها", href: "/courses" },
    { label: "دسته بندی", isActive: true },
  ]

  return (
    <main className="container">
      {/* Breadcrumbs and Back Button Section */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 pt-6">
        <Breadcrumb items={breadcrumbItems} />

        <BackButton useStoredPath={true} fallbackPath="/courses" variant="link" />
      </div>

      {/* Desktop Layout: 80% courses, 20% filters (filters first) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-6 gap-y-8">
        {/* Filter Sidebar Skeleton */}
        <div className="lg:col-span-3">
          <div className="sticky top-8">
            <div className="bg-white/30 backdrop-blur-sm rounded-xl px-5 pt-3 pb-7 border border-neutral-200">
              <div className="h-6 bg-neutral-100 rounded animate-pulse mb-6"></div>

              <div className="flex flex-col space-y-6">
                {/* Category Filter Skeleton */}
                <div className="space-y-2">
                  <div className="h-4 w-20 bg-neutral-100 rounded animate-pulse"></div>
                  <div className="h-10 bg-neutral-100 rounded animate-pulse"></div>
                </div>

                {/* Author Filter Skeleton */}
                <div className="space-y-2">
                  <div className="h-4 w-16 bg-neutral-100 rounded animate-pulse"></div>
                  <div className="h-10 bg-neutral-100 rounded animate-pulse"></div>
                </div>

                {/* Type Filter Skeleton */}
                <div className="space-y-2">
                  <div className="h-4 w-24 bg-neutral-100 rounded animate-pulse"></div>
                  <div className="h-10 bg-neutral-100 rounded animate-pulse"></div>
                </div>

                {/* Status Filter Skeleton */}
                <div className="space-y-2">
                  <div className="h-4 w-28 bg-neutral-100 rounded animate-pulse"></div>
                  <div className="h-10 bg-neutral-100 rounded animate-pulse"></div>
                </div>

                {/* Ordering Filter Skeleton */}
                <div className="space-y-2">
                  <div className="h-4 w-20 bg-neutral-100 rounded animate-pulse"></div>
                  <div className="h-10 bg-neutral-100 rounded animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Courses Grid Skeleton */}
        <div className="lg:col-span-9">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {Array.from({ length: 9 }).map((_, index) => (
              <CourseCardSkeleton key={index} />
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}




