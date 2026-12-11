import React from "react";
import { cn } from "@/lib/utils";

interface HeartIconProps {
  width?: number | string;
  height?: number | string;
  color?: string;
  className?: string;
}

const HeartIcon: React.FC<HeartIconProps> = ({
  width = 25,
  height = 24,
  color = "#1A1A1A",
  className,
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 25 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
    >
      <path
        d="M13.12 20.8101C12.78 20.9301 12.22 20.9301 11.88 20.8101C8.98 19.8201 2.5 15.6901 2.5 8.6901C2.5 5.6001 4.99 3.1001 8.06 3.1001C9.88 3.1001 11.49 3.9801 12.5 5.3401C13.51 3.9801 15.13 3.1001 16.94 3.1001C20.01 3.1001 22.5 5.6001 22.5 8.6901C22.5 15.6901 16.02 19.8201 13.12 20.8101Z"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default HeartIcon;
