import { Breadcrumb } from "@/components/ui/breadcrumb"
import { BackButton } from "@/components/shared"
import CourseFilter from "@/app/(website)/courses/_components/course-filter"
import CoursesList from "@/app/(website)/courses/_components/courses-list"
import CourseSearchSort from "@/app/(website)/courses/_components/course-search-sort"
import { getInitialCourses } from "@/app/(website)/courses/data/catalog-server"
import { getCourseCategoryBySlug } from "@/app/(website)/courses/actions"
import { notFound } from "next/navigation"
import type { CourseFilters } from "@/types/course"

export const dynamic = "force-dynamic"
export const fetchCache = "force-no-store"

interface CategoryPageProps {
  params: Promise<{ slug: string }>
  searchParams: Promise<{
    type?: string
    status?: string
    level?: string
    ordering?: string
    search?: string
  }>
}

export default async function CoursesByCategoryPage({ params, searchParams }: CategoryPageProps) {
  const { slug } = await params
  const sp = await searchParams
  const decodedSlug = decodeURIComponent(slug)

  // Resolve category by slug
  const category = await getCourseCategoryBySlug(decodedSlug)

  if (!category) {
    notFound()
  }

  // Build filters including resolved category id
  const filters: CourseFilters = {
    category: category.id.toString(),
    ...(sp.type && sp.type !== "all" && { type: sp.type }),
    ...(sp.status && sp.status !== "all" && { status: sp.status }),
    ...(sp.level && sp.level !== "all" && { level: sp.level }),
    ...(sp.ordering && sp.ordering !== "all" && { ordering: sp.ordering }),
    ...(sp.search && sp.search.trim() && { search: sp.search.trim() }),
  }

  let initialData
  try {
    initialData = await getInitialCourses(filters)
  } catch (error) {
    console.error("Failed to fetch initial courses by category:", error)
  }

  const breadcrumbItems = [
    { label: "خانه", href: "/" },
    { label: "دوره ها", href: "/courses" },
    { label: category.title, isActive: true },
  ]

  return (
    <main className="container min-h-dvh">

      {/* Breadcrumbs and Back Button Section */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 pt-6">
        <Breadcrumb items={breadcrumbItems} />

        <BackButton useStoredPath={true} fallbackPath="/courses" variant="link" />
      </div>

      {/* Desktop Layout: 80% courses, 20% filters (filters first) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-6 gap-y-8">
        <div className="lg:col-span-3">
          <div className="sticky top-8">
            <CourseFilter />
          </div>
        </div>

        <section className="lg:col-span-9">
          <div className="mb-6">
            <CourseSearchSort />
          </div>
          <CoursesList initialData={initialData} categoryId={category.id.toString()} />
        </section>
      </div>
    </main>
  )
}




