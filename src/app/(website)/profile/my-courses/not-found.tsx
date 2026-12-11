import { Button } from "@/components/ui/button";
import { BackButton } from "@/components/shared";
import Link from "next/link";

export default function MyCoursesNotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          صفحه مورد نظر یافت نشد
        </h1>
        <p className="text-gray-600 mb-6">
          صفحه‌ای که به دنبال آن هستید وجود ندارد یا حذف شده است.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <BackButton useStoredPath={true} fallbackPath="/profile" />
        <Link href="/courses">
          <Button variant="outline">مشاهده دوره‌ها</Button>
        </Link>
      </div>
    </div>
  );
}
