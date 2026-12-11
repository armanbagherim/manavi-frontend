import { Breadcrumb } from "@/components/ui/breadcrumb";
import { BackButton } from "@/components/shared";

export default function NotFound() {
  const breadcrumbItems = [
    { label: "خانه", href: "/" },
    { label: "فروشگاه", href: "/marketplace" },
    { label: "محصول یافت نشد", isActive: true },
  ];

  return (
    <main className="container min-h-[80vh] px-4 sm:px-6 lg:px-8">
      {/* Breadcrumbs and Back Button Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 sm:mb-8 mt-4 sm:mt-8">
        <Breadcrumb items={breadcrumbItems} />

        <BackButton
          useStoredPath={true}
          fallbackPath="/marketplace"
          variant="link"
        />
      </div>

      {/* Not Found Content */}
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              محصول یافت نشد
            </h1>
            <p className="text-gray-600">
              متأسفانه محصول مورد نظر شما وجود ندارد یا حذف شده است.
            </p>
          </div>
          <BackButton useStoredPath={true} fallbackPath="/marketplace">
            بازگشت به فروشگاه
          </BackButton>
        </div>
      </div>
    </main>
  );
}
