"use client";

import { Button } from "@/components/ui/button";
import { BackButton } from "@/components/shared";
import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 min-h-[80vh] flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          خطا در بارگذاری مقاله
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          متأسفانه مشکلی در بارگذاری مقاله پیش آمده است. لطفاً دوباره تلاش کنید.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button onClick={reset} className="flex items-center gap-2">
            تلاش مجدد
          </Button>
          <BackButton
            useStoredPath={true}
            fallbackPath="/blogs"
            variant="outline"
          />
        </div>
      </div>
    </div>
  );
}
