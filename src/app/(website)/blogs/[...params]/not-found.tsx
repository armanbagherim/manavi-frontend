import { BackButton } from "@/components/shared";

export default function NotFound() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 min-h-[80vh] flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          مقاله یافت نشد
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          متأسفانه مقاله مورد نظر شما یافت نشد. ممکن است حذف شده باشد یا آدرس
          اشتباه باشد.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <BackButton useStoredPath={true} fallbackPath="/blogs">
            بازگشت به مقالات
          </BackButton>
          <BackButton useStoredPath={true} fallbackPath="/" variant="outline">
            بازگشت به خانه
          </BackButton>
        </div>
      </div>
    </div>
  );
}
