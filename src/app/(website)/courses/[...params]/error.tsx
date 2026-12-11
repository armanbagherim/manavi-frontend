"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { BackButton } from "@/components/shared";
import { AlertCircle } from "lucide-react";

export default function CourseError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Course detail error:", error);
  }, [error]);

  return (
    <main className="container">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 pt-6">
        <BackButton
          useStoredPath={true}
          fallbackPath="/courses"
          variant="link"
        />
      </div>

      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        <div className="mb-6">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            خطا در بارگذاری دوره
          </h1>
          <p className="text-gray-600 mb-6">
            متأسفانه در بارگذاری اطلاعات دوره مشکلی پیش آمده است.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <Button onClick={reset} variant="default">
            تلاش مجدد
          </Button>
          <BackButton
            useStoredPath={true}
            fallbackPath="/courses"
            variant="outline"
          >
            بازگشت به لیست دوره‌ها
          </BackButton>
        </div>

        {process.env.NODE_ENV === "development" && (
          <details className="mt-8 text-left max-w-md">
            <summary className="cursor-pointer text-sm text-gray-500 mb-2">
              جزئیات خطا (فقط در حالت توسعه)
            </summary>
            <pre className="text-xs bg-gray-100 p-4 rounded overflow-auto">
              {error.message}
            </pre>
          </details>
        )}
      </div>
    </main>
  );
}
