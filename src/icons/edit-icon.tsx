import React from "react";
import { cn } from "@/lib/utils";

interface EditIconProps {
  width?: number | string;
  height?: number | string;
  color?: string;
  className?: string;
}

const EditIcon: React.FC<EditIconProps> = ({
  width = 21,
  height = 20,
  color = "#242424",
  className,
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 21 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
    >
      <path
        d="M11.3835 3.00002L4.54179 10.2417C4.28345 10.5167 4.03345 11.0584 3.98345 11.4334L3.67512 14.1334C3.56679 15.1084 4.26679 15.775 5.23345 15.6084L7.91679 15.15C8.29179 15.0834 8.81679 14.8084 9.07512 14.525L15.9168 7.28335C17.1001 6.03335 17.6335 4.60835 15.7918 2.86668C13.9585 1.14168 12.5668 1.75002 11.3835 3.00002Z"
        stroke={color}
        strokeWidth="1.5"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10.2422 4.2085C10.6005 6.5085 12.4672 8.26683 14.7839 8.50016"
        stroke={color}
        strokeWidth="1.5"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M2.83203 18.3335H17.832"
        stroke={color}
        strokeWidth="1.5"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default EditIcon;
