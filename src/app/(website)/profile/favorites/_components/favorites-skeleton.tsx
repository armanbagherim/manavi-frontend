import { Card, CardContent } from "@/components/ui/card";

export function FavoritesSkeleton() {
  return (
    <div className="w-full py-2" dir="rtl">
      {/* Tabs List Skeleton */}
      <div className="flex space-x-1 space-x-reverse border-b border-gray-200 bg-transparent mb-6">
        <div className="h-10 w-20 rounded-md bg-neutral-200 animate-pulse" />
        <div className="h-10 w-24 rounded-md bg-neutral-200 animate-pulse" />
        <div className="h-10 w-20 rounded-md bg-neutral-200 animate-pulse" />
      </div>

      {/* Tab Content Skeleton */}
      <div className="space-y-4">
        {/* Course Cards Skeleton */}
        <div className="grid gap-4">
          {Array.from({ length: 3 }).map((_, index) => (
            <Card
              key={index}
              className="overflow-hidden bg-white rounded-lg border border-accent"
            >
              <CardContent className="px-3 py-1">
                <div className="flex flex-col sm:flex-row gap-4">
                  {/* Image Skeleton */}
                  <div className="relative w-full sm:w-32 aspect-square flex-shrink-0 mx-auto sm:mx-0">
                    <div className="w-full h-full rounded-lg bg-neutral-200 animate-pulse" />
                  </div>

                  {/* Content Skeleton */}
                  <div className="flex-1 flex flex-col sm:flex-row sm:justify-between min-w-0 gap-4">
                    <div className="flex-1 flex flex-col justify-between">
                      {/* Title and Badge Skeleton */}
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="flex-1 space-y-2">
                          <div className="h-6 w-3/4 bg-neutral-200 rounded animate-pulse" />
                          <div className="h-4 w-1/2 bg-neutral-200 rounded animate-pulse" />
                        </div>
                        <div className="h-6 w-20 flex-shrink-0 bg-neutral-200 rounded animate-pulse" />
                      </div>

                      {/* Price and Button Skeleton */}
                      <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-3">
                        <div className="h-10 w-32 rounded-xl bg-neutral-200 animate-pulse" />
                        <div className="flex items-center gap-2">
                          <div className="h-6 w-24 bg-neutral-200 rounded animate-pulse" />
                          <div className="h-10 w-48 rounded-xl bg-neutral-200 animate-pulse" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
