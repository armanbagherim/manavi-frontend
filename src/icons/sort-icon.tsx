import React from "react";
import { cn } from "@/lib/utils";

interface SortIconProps {
  width?: number | string;
  height?: number | string;
  color?: string;
  className?: string;
}

const SortIcon: React.FC<SortIconProps> = ({
  width = 24,
  height = 24,
  color = "#1A1A1A",
  className,
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 25"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
    >
      <path
        d="M3 7.5H21"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M6 12.5H18"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M10 17.5H14"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
};

export default SortIcon;
