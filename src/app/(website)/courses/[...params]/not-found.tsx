import { Button } from "@/components/ui/button";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { BackButton } from "@/components/shared";
import { Search } from "lucide-react";
import Link from "next/link";

export default function CourseNotFound() {
  const breadcrumbItems = [
    { label: "خانه", href: "/" },
    { label: "دوره ها", href: "/courses" },
    { label: "دوره یافت نشد", isActive: true },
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

      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        <div className="mb-6">
          <Search className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            دوره مورد نظر یافت نشد
          </h1>
          <p className="text-gray-600 mb-6">
            متأسفانه دوره‌ای با این مشخصات وجود ندارد یا ممکن است حذف شده باشد.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="/courses">
            <Button variant="default">مشاهده همه دوره‌ها</Button>
          </Link>
          <BackButton useStoredPath={true} fallbackPath="/" variant="outline">
            بازگشت به صفحه اصلی
          </BackButton>
        </div>
      </div>
    </main>
  );
}
