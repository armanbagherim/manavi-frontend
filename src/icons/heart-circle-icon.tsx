import React from "react";
import { cn } from "@/lib/utils";

interface HeartCircleIconProps {
  width?: number | string;
  height?: number | string;
  color?: string;
  className?: string;
}

const HeartCircleIcon: React.FC<HeartCircleIconProps> = ({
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
        d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.3316 17.4501C12.1516 17.5101 11.8416 17.5101 11.6616 17.4501C10.1016 16.9201 6.60156 14.6901 6.60156 10.9101C6.60156 9.24013 7.94156 7.89014 9.60156 7.89014C10.5816 7.89014 11.4516 8.36013 12.0016 9.10013C12.5416 8.37013 13.4216 7.89014 14.4016 7.89014C16.0616 7.89014 17.4016 9.24013 17.4016 10.9101C17.4016 14.6901 13.9016 16.9201 12.3316 17.4501Z"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default HeartCircleIcon;
