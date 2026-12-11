import { Breadcrumb } from "@/components/ui/breadcrumb";
import { BackButton } from "@/components/shared";

export default function CourseLoading() {
  const breadcrumbItems = [
    { label: "خانه", href: "/" },
    { label: "دوره ها", href: "/courses" },
    { label: "در حال بارگذاری...", isActive: true },
  ];

  return (
    <main className="container">
      {/* Breadcrumbs and Back Button Section */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 pt-6">
        <Breadcrumb items={breadcrumbItems} />

        <BackButton
          useStoredPath={true}
          fallbackPath="/courses"
          variant="link"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-12 gap-y-6">
        {/* Left Side - Course Image and Pricing */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {/* Course Image Skeleton */}
          <div className="flex-1">
            <div className="relative aspect-[1/1.2] rounded-lg overflow-hidden bg-neutral-100 animate-pulse"></div>
          </div>
        </div>

        {/* Right Side - Course Content */}
        <div className="lg:col-span-8 flex flex-col justify-between gap-6">
          {/* Course Title Skeleton */}
          <div>
            <div className="h-8 bg-neutral-100 rounded animate-pulse mb-4"></div>
            <div className="h-6 bg-neutral-100 rounded animate-pulse mb-2"></div>
            <div className="h-6 bg-neutral-100 rounded animate-pulse mb-2"></div>
            <div className="h-6 bg-neutral-100 rounded animate-pulse w-3/4"></div>
          </div>

          {/* Pricing Section Skeleton */}
          <div className="max-w-md flex flex-col gap-2">
            <div className="self-end flex items-center gap-4 mb-4">
              <div className="h-6 w-16 bg-neutral-100 rounded animate-pulse"></div>
              <div className="h-6 w-24 bg-neutral-100 rounded animate-pulse"></div>
            </div>

            {/* Register Button Skeleton */}
            <div className="h-12 bg-neutral-100 rounded animate-pulse"></div>
          </div>
        </div>
      </div>
    </main>
  );
}
