import React from "react";

interface LoadingStateProps {
  skeletonCount?: number;
  skeletonComponent?: React.ReactNode;
  className?: string;
  message?: string;
  showSpinner?: boolean;
}

export const LoadingState: React.FC<LoadingStateProps> = ({
  skeletonCount = 6,
  skeletonComponent,
  className = "",
  message,
  showSpinner = false,
}) => {
  if (showSpinner) {
    return (
      <div className={`flex justify-center items-center py-8 ${className}`}>
        <div className="flex items-center gap-3">
          <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
          <span className="text-gray-600">
            {message || "در حال بارگذاری..."}
          </span>
        </div>
      </div>
    );
  }

  if (skeletonComponent) {
    return (
      <div className={className}>
        {Array.from({ length: skeletonCount }).map((_, index) => (
          <React.Fragment key={index}>{skeletonComponent}</React.Fragment>
        ))}
      </div>
    );
  }

  return (
    <div
      className={`grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 ${className}`}
    >
      {Array.from({ length: skeletonCount }).map((_, index) => (
        <div
          key={index}
          className="animate-pulse bg-gray-200 rounded-lg h-48"
        />
      ))}
    </div>
  );
};
