import { Breadcrumb } from "@/components/ui/breadcrumb";
import { BackButton, LoadingState } from "@/components/shared";

export default function Loading() {
  const breadcrumbItems = [
    { label: "خانه", href: "/" },
    { label: "فروشگاه", href: "/marketplace" },
    { label: "در حال بارگذاری...", isActive: true },
  ];

  return (
    <main className="container">
      {/* Breadcrumbs and Back Button Section */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 pt-6">
        <Breadcrumb items={breadcrumbItems} />

        <BackButton
          useStoredPath={true}
          fallbackPath="/marketplace"
          variant="link"
        />
      </div>

      {/* Loading Content */}
      <section className="flex-1 flex flex-col gap-4">
        {/* Product Details Section Skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-12 gap-y-6">
          {/* Left Side - Product Image Skeleton */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="flex-1">
              <div className="relative aspect-[1/1.2] rounded-lg overflow-hidden bg-gray-200 animate-pulse" />
            </div>
          </div>

          {/* Right Side - Product Content Skeleton */}
          <div className="lg:col-span-8 flex flex-col justify-between gap-6">
            {/* Title and Description Skeleton */}
            <div>
              <div className="h-8 bg-gray-200 rounded mb-4 animate-pulse" />
              <div className="h-6 bg-gray-200 rounded mb-4 w-3/4 animate-pulse" />
              <div className="space-y-2">
                <div className="h-4 bg-gray-200 rounded animate-pulse" />
                <div className="h-4 bg-gray-200 rounded w-5/6 animate-pulse" />
                <div className="h-4 bg-gray-200 rounded w-4/6 animate-pulse" />
              </div>
            </div>

            {/* Pricing Section Skeleton */}
            <div className="max-w-md flex flex-col gap-2">
              <div className="self-end flex items-center gap-4 mb-4">
                <div className="h-6 bg-gray-200 rounded w-16 animate-pulse" />
                <div className="h-6 bg-gray-200 rounded w-24 animate-pulse" />
              </div>
              <div className="h-12 bg-gray-200 rounded animate-pulse" />
            </div>
          </div>
        </div>

        {/* Product Content Skeleton */}
        <div className="mt-8">
          <div className="space-y-4">
            <div className="h-6 bg-gray-200 rounded w-1/3 animate-pulse" />
            <div className="space-y-2">
              <div className="h-4 bg-gray-200 rounded animate-pulse" />
              <div className="h-4 bg-gray-200 rounded w-5/6 animate-pulse" />
              <div className="h-4 bg-gray-200 rounded w-4/6 animate-pulse" />
            </div>
          </div>
        </div>
      </section>

      {/* Related Products Skeleton */}
      <section className="mt-12 sm:mt-16 lg:mt-20">
        <div className="w-full">
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-gray-900 mb-8">
            محصولات مشابه
          </h2>
          <LoadingState
            skeletonCount={4}
            skeletonComponent={<MarketplaceItemSkeleton />}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          />
        </div>
      </section>
    </main>
  );
}

// Marketplace item skeleton component
const MarketplaceItemSkeleton = () => (
  <div className="flex flex-col w-full rounded-lg sm:rounded-xl overflow-hidden bg-white pt-0 pb-4 shadow-sm animate-pulse">
    <div className="p-2 sm:p-3">
      {/* Image skeleton */}
      <div className="h-28 sm:h-32 md:h-36 lg:h-40 xl:h-[188.5px] w-full bg-gray-200 rounded-lg mb-2 sm:mb-3" />

      {/* Content skeleton */}
      <div className="flex flex-col w-full space-y-2 sm:space-y-3">
        <div className="p-2">
          <div className="h-4 bg-gray-200 rounded mb-2" />
          <div className="h-4 bg-gray-200 rounded w-3/4" />
        </div>
        <div className="px-2">
          <div className="h-3 bg-gray-200 rounded w-1/2" />
        </div>
      </div>
    </div>
  </div>
);
