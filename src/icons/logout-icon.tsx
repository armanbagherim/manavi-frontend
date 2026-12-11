import React from "react";
import { cn } from "@/lib/utils";

interface LogoutIconProps {
  width?: number | string;
  height?: number | string;
  color?: string;
  className?: string;
}

const LogoutIcon: React.FC<LogoutIconProps> = ({
  width = 24,
  height = 24,
  color = "#1A1A1A",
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
        d="M15.1016 16.4398C14.7916 20.0398 12.9416 21.5098 8.89156 21.5098L8.76156 21.5098C4.29156 21.5098 2.50156 19.7198 2.50156 15.2498L2.50156 8.72977C2.50156 4.25977 4.29156 2.46977 8.76156 2.46977L8.89156 2.46977C12.9116 2.46976 14.7616 3.91976 15.0916 7.45976"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.99891 12L20.3789 12"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18.15 15.3501L21.5 12.0001L18.15 8.6501"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default LogoutIcon;
