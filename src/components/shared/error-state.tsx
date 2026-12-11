import React from "react";
import { Button } from "@/components/ui/button";

interface ErrorStateProps {
  title?: string;
  description?: string;
  buttonText?: string;
  onRetry?: () => void;
  onCancel?: () => void;
  cancelButtonText?: string;
  icon?: React.ReactNode;
  className?: string;
  showButton?: boolean;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  title = "خطا در بارگذاری",
  description = "متأسفانه مشکلی پیش آمده است.",
  buttonText = "تلاش مجدد",
  onRetry,
  onCancel,
  cancelButtonText = "انصراف",
  icon,
  className = "",
  showButton = true,
}) => {
  const defaultIcon = (
    <svg
      className="w-8 h-8 text-red-500"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
      />
    </svg>
  );

  return (
    <div className={`text-center py-12 ${className}`}>
      <div className="max-w-md mx-auto">
        <div className="size-auto flex items-center justify-center mx-auto mb-4">
          {icon || defaultIcon}
        </div>
        <h3 className="text-lg font-semibold text-error-400 mb-2">{title}</h3>
        <p className="text-gray-500 mb-4">{description}</p>
        {showButton && (onRetry || onCancel) && (
          <div className="flex flex-col md:flex-row w-full md:w-sm lg:w-md gap-3 mt-8 md:justify-center md:items-center">
            {onRetry && (
              <Button
                onClick={onRetry}
                className="w-full flex-1 md:w-[50%] px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
              >
                {buttonText}
              </Button>
            )}
            {onCancel && (
              <Button
                onClick={onCancel}
                variant="outline"
                className="w-full flex-1 md:w-[50%] px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                {cancelButtonText}
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
