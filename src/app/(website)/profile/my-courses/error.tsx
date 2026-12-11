"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, AlertCircle } from "lucide-react";
import Link from "next/link";

export default function MyCoursesError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("My courses error:", error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <div className="mb-6">
        <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          خطا در بارگذاری دوره‌های شما
        </h1>
        <p className="text-gray-600 mb-6">
          متأسفانه در بارگذاری دوره‌های شما مشکلی پیش آمده است.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <Button onClick={reset} variant="default">
          تلاش مجدد
        </Button>
        <Link href="/courses">
          <Button variant="outline">مشاهده همه دوره‌ها</Button>
        </Link>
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
  );
}
