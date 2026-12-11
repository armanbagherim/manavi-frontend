"use client";

import { useEffect } from "react";
import { ErrorState } from "@/components/shared";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error("Marketplace detail page error:", error);
  }, [error]);

  return (
    <div className="container min-h-[80vh] px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <ErrorState
        title="خطا در بارگذاری محصول"
        description="متأسفانه مشکلی در بارگذاری محصول پیش آمده است."
        buttonText="تلاش مجدد"
        onRetry={reset}
      />
    </div>
  );
}
