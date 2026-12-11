import React from "react";
import { Button } from "@/components/ui/button";

interface SuccessStateProps {
  title?: string;
  description?: string;
  buttonText?: string;
  onAction?: () => void;
  icon?: React.ReactNode;
  className?: string;
  showButton?: boolean;
  countdown?: number;
}

export const SuccessState: React.FC<SuccessStateProps> = ({
  title = "عملیات موفق",
  description = "عملیات با موفقیت انجام شد.",
  buttonText = "ادامه",
  onAction,
  icon,
  className = "",
  showButton = true,
  countdown,
}) => {
  const defaultIcon = (
    <svg
      className="w-8 h-8 text-green-500"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M5 13l4 4L19 7"
      />
    </svg>
  );

  return (
    <div className={`text-center py-12 ${className}`}>
      <div className="max-w-md mx-auto">
        <div className="size-auto flex items-center justify-center mx-auto mb-4">
          {icon || defaultIcon}
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-500 mb-4">{description}</p>
        {countdown !== undefined && (
          <p className="text-sm text-muted-foreground mb-4">
            {countdown} ثانیه تا بازگشت به صفحه سفارشات
          </p>
        )}
        {showButton && onAction && (
          <Button
            onClick={onAction}
            className="w-full md:min-w-sm mt-8 lg:min-w-md px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
          >
            {buttonText}
          </Button>
        )}
      </div>
    </div>
  );
};
