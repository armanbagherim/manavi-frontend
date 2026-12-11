import { cn } from "@/lib/utils";

interface ProfileFieldSkeletonProps {
  className?: string;
}

export function ProfileFieldSkeleton({ className }: ProfileFieldSkeletonProps) {
  return (
    <div
      className={cn(
        "bg-gray-100 rounded-lg p-4 flex items-center justify-between animate-pulse",
        className
      )}
    >
      <div className="flex-1">
        <div className="h-4 bg-gray-300 rounded mb-1 w-24"></div>
        <div className="h-5 bg-gray-300 rounded w-32"></div>
      </div>
      <div className="w-8 h-8 bg-gray-300 rounded"></div>
    </div>
  );
}

export function ProfileSkeleton() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      {/* First Row - 3 columns */}
      <div className="lg:col-span-1">
        <ProfileFieldSkeleton />
      </div>

      <div className="lg:col-span-1">
        <ProfileFieldSkeleton />
      </div>

      <div className="lg:col-span-1">
        <ProfileFieldSkeleton />
      </div>

      {/* Second Row - Address spans 2 cols, Postal code 1 col */}
      <div className="lg:col-span-2">
        <ProfileFieldSkeleton />
      </div>

      <div className="lg:col-span-1">
        <ProfileFieldSkeleton />
      </div>
    </div>
  );
}
