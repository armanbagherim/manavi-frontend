import { Breadcrumb } from "@/components/ui/breadcrumb";
import { BackButton } from "@/components/shared";

export default function Loading() {
  const breadcrumbItems = [
    { label: "خانه", href: "/" },
    { label: "مقالات", href: "/blogs" },
    { label: "در حال بارگذاری...", isActive: true },
  ];

  return (
    <main className="container">
      {/* Breadcrumbs and Back Button Section */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 pt-6">
        <Breadcrumb items={breadcrumbItems} />

        <BackButton useStoredPath={true} fallbackPath="/blogs" variant="link" />
      </div>

      {/* Loading skeleton */}
      <div className="animate-pulse">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-12 gap-y-6">
          {/* Left Side - Blog Image skeleton */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="flex-1">
              <div className="relative aspect-[1/1.2] rounded-lg overflow-hidden bg-neutral-100 animate-pulse duration-1000"></div>
            </div>
          </div>

          {/* Right Side - Blog Content skeleton */}
          <div className="lg:col-span-8 flex flex-col justify-between gap-6">
            <div>
              <div>
                <div className="h-8 sm:h-10 md:h-12 lg:h-14 xl:h-16 bg-gray-200 rounded mb-4" />
                <div className="h-6 sm:h-8 md:h-10 lg:h-12 bg-gray-200 rounded w-3/4 mb-4" />
              </div>

              {/* Meta Information skeleton */}
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <div className="h-4 bg-gray-200 rounded w-20" />
                <div className="h-4 bg-gray-200 rounded w-32" />
                <div className="h-4 bg-gray-200 rounded w-24" />
                <div className="h-4 bg-gray-200 rounded w-28" />
              </div>

              {/* Tags skeleton */}
              <div className="flex flex-wrap gap-2 mb-6">
                <div className="h-6 bg-gray-200 rounded w-16" />
                <div className="h-6 bg-gray-200 rounded w-20" />
                <div className="h-6 bg-gray-200 rounded w-18" />
              </div>
            </div>

            {/* Action Section skeleton */}
            <div className="max-w-md flex flex-col gap-2">
              <div className="h-12 bg-gray-200 rounded w-full" />
            </div>
          </div>
        </div>

        {/* Content skeleton */}
        <section className="flex flex-col gap-4 py-12">
          <div className="space-y-4">
            <div className="h-4 bg-gray-200 rounded" />
            <div className="h-4 bg-gray-200 rounded w-5/6" />
            <div className="h-4 bg-gray-200 rounded w-4/6" />
            <div className="h-4 bg-gray-200 rounded w-3/6" />
            <div className="h-4 bg-gray-200 rounded w-5/6" />
            <div className="h-4 bg-gray-200 rounded w-4/6" />
            <div className="h-4 bg-gray-200 rounded w-3/6" />
            <div className="h-4 bg-gray-200 rounded w-5/6" />
            <div className="h-4 bg-gray-200 rounded w-4/6" />
            <div className="h-4 bg-gray-200 rounded w-3/6" />
          </div>
        </section>
      </div>
    </main>
  );
}
