import { SVGProps } from "react";

export function TrashIcon({
  width = 16,
  height = 16,
  color = "#1A1A1A",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <g clipPath="url(#clip0_1052_18535)">
        <path
          d="M14 3.98665C11.78 3.76665 9.54667 3.65332 7.32 3.65332C6 3.65332 4.68 3.71999 3.36 3.85332L2 3.98665"
          stroke={color}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M5.66406 3.3135L5.81073 2.44016C5.9174 1.80683 5.9974 1.3335 7.12406 1.3335H8.87073C9.9974 1.3335 10.0841 1.8335 10.1841 2.44683L10.3307 3.3135"
          stroke={color}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12.563 6.09326L12.1297 12.8066C12.0564 13.8533 11.9964 14.6666 10.1364 14.6666H5.85635C3.99635 14.6666 3.93635 13.8533 3.86302 12.8066L3.42969 6.09326"
          stroke={color}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M6.88281 11H9.10281"
          stroke={color}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M6.33594 8.3335H9.66927"
          stroke={color}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_1052_18535">
          <rect width="16" height="16" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}
