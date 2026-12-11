import React from "react";
import { Button } from "@/components/ui/button";

interface EmptyStateProps {
  title?: string;
  description?: string;
  buttonText?: string;
  onAction?: () => void;
  icon?: React.ReactNode;
  className?: string;
  showButton?: boolean;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title = "هیچ موردی یافت نشد",
  description = "در حال حاضر هیچ موردی وجود ندارد.",
  buttonText = "بازگشت",
  onAction,
  icon,
  className = "",
  showButton = false,
}) => {
  const defaultIcon = (
    <svg
      className="w-8 h-8 text-gray-400"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.47-.881-6.08-2.33"
      />
    </svg>
  );

  return (
    <div className={`text-center py-12 ${className}`}>
      <div className="max-w-md mx-auto">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          {icon || defaultIcon}
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-500 mb-4">{description}</p>
        {showButton && onAction && (
          <Button
            onClick={onAction}
            className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
          >
            {buttonText}
          </Button>
        )}
      </div>
    </div>
  );
};
