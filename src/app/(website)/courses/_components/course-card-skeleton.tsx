export default function CourseCardSkeleton() {
  return (
    <div className="relative aspect-[1/1.4] rounded-lg overflow-hidden bg-neutral-100 animate-pulse">
      {/* Badge skeleton in top-right */}
      <div className="absolute top-4 right-4 z-10">
        <div className="h-6 w-12 bg-neutral-200 rounded-full"></div>
      </div>

      {/* Content overlay with dark shadow at bottom */}
      <div className="absolute inset-0 flex flex-col justify-end">
        {/* Dark gradient shadow at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-neutral-200 via-neutral-100 to-transparent" />

        {/* Text content skeleton above shadow */}
        <div className="relative z-10 p-6">
          <div className="h-6 bg-neutral-200 rounded mb-2"></div>
          <div className="h-4 bg-neutral-200 rounded w-3/4"></div>
        </div>
      </div>
    </div>
  );
}
