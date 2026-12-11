import React from "react";
import { cn } from "@/lib/utils";

interface ArrowDownIconProps {
  width?: number | string;
  height?: number | string;
  color?: string;
  className?: string;
}

const ArrowDownIcon: React.FC<ArrowDownIconProps> = ({
  width = 24,
  height = 24,
  color = "#4A4A4A",
  className,
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
    >
      <path
        d="M19.9201 8.9502L13.4001 15.4702C12.6301 16.2402 11.3701 16.2402 10.6001 15.4702L4.08008 8.9502"
        stroke={color}
        strokeWidth="1.5"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default ArrowDownIcon;
