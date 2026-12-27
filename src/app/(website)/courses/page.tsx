import { Breadcrumb } from "@/components/ui/breadcrumb";
import { BackButton } from "@/components/shared";
import CourseFilter from "./_components/course-filter";
import CoursesList from "./_components/courses-list";
import CourseSearchSort from "./_components/course-search-sort";
import { getInitialCourses } from "@/app/(website)/courses/data/catalog-server";
import { CourseFilters } from "@/types/course";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Route } from "lucide-react";

interface CoursesPageProps {
  searchParams: Promise<{
    category?: string;
    type?: string;
    status?: string;
    level?: string;
    ordering?: string;
    search?: string;
  }>;
}

export default async function CoursesPage({ searchParams }: CoursesPageProps) {
  const breadcrumbItems = [
    { label: "خانه", href: "/" },
    { label: "دوره ها", isActive: true },
  ];

  // Extract filters from URL parameters
  const params = await searchParams;
  const filters: CourseFilters = {
    ...(params.category &&
      params.category !== "all" && { category: params.category }),
    ...(params.type && params.type !== "all" && { type: params.type }),
    ...(params.status && params.status !== "all" && { status: params.status }),
    ...(params.level && params.level !== "all" && { level: params.level }),
    ...(params.ordering &&
      params.ordering !== "all" && { ordering: params.ordering }),
    ...(params.search &&
      params.search.trim() && { search: params.search.trim() }),
  };

  // Fetch initial data on the server
  let initialData;
  try {
    initialData = await getInitialCourses(filters);
  } catch (error) {
    console.error("Failed to fetch initial courses:", error);
    // Continue without initial data, client will handle the error
  }

  return (
    <main className="container min-h-dvh">
      {/* Breadcrumbs and Back Button Section */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 pt-6">
        <Breadcrumb items={breadcrumbItems} />

        <BackButton useStoredPath={true} fallbackPath="/" variant="link" />
      </div>

      {/* Learning paths shortcut */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 pt-6 rounded-2xl border border-primary/30 bg-primary/5 px-5 py-4">
        <div className="flex items-center gap-3">
          <Route className="size-6 text-primary" />
          <div>
            <p className="font-bold text-neutral-900">مسیرهای یادگیری</p>
            <p className="text-sm text-neutral-600">
              دوره‌های مورد نیاز خود را بر اساس مسیر یادگیری پیدا کنید
            </p>
          </div>
        </div>
        <Button asChild size="sm" variant="secondary-outline">
          <Link href="/courses/paths">مشاهده مسیرها</Link>
        </Button>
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
          <CoursesList initialData={initialData} />
        </section>
      </div>
    </main>
  );
}
